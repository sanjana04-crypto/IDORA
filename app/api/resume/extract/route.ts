import { NextResponse } from "next/server";
import { PDFParse } from "pdf-parse";
import mammoth from "mammoth";

export const runtime = "nodejs";

type Experience = {
  id: number;
  role: string;
  company: string;
  timeline: string;
  description: string;
};

type Project = {
  id: number;
  title: string;
  role: string;
  technologies: string;
  description: string;
};

type Education = {
  id: number;
  institution: string;
  degree: string;
  timeline: string;
};

function cleanLines(text: string) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function findSection(
  lines: string[],
  keywords: string[]
): string[] {
  const startIndex = lines.findIndex((line) =>
    keywords.some(
      (keyword) =>
        line.toLowerCase() === keyword ||
        line.toLowerCase().includes(keyword)
    )
  );

  if (startIndex === -1) return [];

  const nextSectionIndex = lines.findIndex(
    (line, index) =>
      index > startIndex &&
      [
        "experience",
        "work experience",
        "education",
        "skills",
        "technical skills",
        "projects",
        "project",
        "certifications",
        "achievements",
        "languages",
      ].some((keyword) => line.toLowerCase().includes(keyword))
  );

  return lines.slice(
    startIndex + 1,
    nextSectionIndex === -1 ? undefined : nextSectionIndex
  );
}

function parseResume(text: string) {
  const lines = cleanLines(text);

  const fullName =
    lines.find(
      (line) =>
        /^[A-Za-z]+(?:\s+[A-Za-z]+){1,3}$/.test(line) &&
        !line.toLowerCase().includes("resume")
    ) ||
    lines[0] ||
    "";

  const emailLine =
    lines.find((line) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+/.test(line)
    ) || "";

  const nameIndex = lines.indexOf(fullName);
  const possibleHeadline =
    lines
      .slice(nameIndex + 1, Math.min(nameIndex + 6, lines.length))
      .find(
        (line) =>
          line !== emailLine &&
          !line.includes("@") &&
          !line.match(/^\+?\d[\d\s()-]{7,}$/)
      ) || "";

  const skillsSection = findSection(lines, [
    "skills",
    "technical skills",
    "key skills",
    "core skills",
  ]);

  const skillsText = skillsSection.join(", ");

  const skills = Array.from(
    new Set(
      skillsText
        .split(/[,|•·\n]/)
        .map((skill) => skill.trim())
        .filter(
          (skill) =>
            skill.length > 1 &&
            skill.length < 40 &&
            !skill.match(/^\d+$/)
        )
    )
  ).slice(0, 20);

  const educationSection = findSection(lines, [
    "education",
    "academic background",
    "academic qualifications",
  ]);

  const education: Education[] = [];

  if (educationSection.length > 0) {
    const chunks = educationSection.slice(0, 12);

    for (let i = 0; i < chunks.length; i += 3) {
      const institution = chunks[i] || "";
      const degree = chunks[i + 1] || "";
      const timeline = chunks[i + 2] || "";

      if (institution || degree) {
        education.push({
          id: Date.now() + i,
          institution,
          degree,
          timeline,
        });
      }
    }
  }

  const projectSection = findSection(lines, [
    "projects",
    "project experience",
    "academic projects",
  ]);

  const projects: Project[] = [];

  if (projectSection.length > 0) {
    const chunks = projectSection.slice(0, 15);

    for (let i = 0; i < chunks.length; i += 4) {
      const title = chunks[i] || "";

      if (title) {
        projects.push({
          id: Date.now() + 100 + i,
          title,
          role: "",
          technologies: "",
          description: chunks.slice(i + 1, i + 4).join(" "),
        });
      }
    }
  }

  const experienceSection = findSection(lines, [
    "experience",
    "work experience",
    "professional experience",
    "employment",
  ]);

  const experiences: Experience[] = [];

  if (experienceSection.length > 0) {
    const chunks = experienceSection.slice(0, 20);

    for (let i = 0; i < chunks.length; i += 4) {
      const role = chunks[i] || "";

      if (role) {
        experiences.push({
          id: Date.now() + 200 + i,
          role,
          company: chunks[i + 1] || "",
          timeline: "",
          description: chunks.slice(i + 2, i + 4).join(" "),
        });
      }
    }
  }

  const aboutLines = lines
    .slice(Math.max(nameIndex + 1, 0), Math.min(nameIndex + 6, lines.length))
    .filter(
      (line) =>
        line !== possibleHeadline &&
        line !== emailLine &&
        !line.match(/^\+?\d[\d\s()-]{7,}$/)
    );

  const about = aboutLines.join(" ").slice(0, 600);

  return {
    rawText: text,
    fullName,
    headline: possibleHeadline,
    about,
    skills,
    experiences,
    projects,
    education,
  };
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        {
          error: "No file was uploaded.",
        },
        {
          status: 400,
        }
      );
    }

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        {
          error: "Only PDF and DOCX files are supported.",
        },
        {
          status: 400,
        }
      );
    }

    const maxFileSize = 10 * 1024 * 1024;

    if (file.size > maxFileSize) {
      return NextResponse.json(
        {
          error: "File size must be smaller than 10 MB.",
        },
        {
          status: 400,
        }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let extractedText = "";

    if (file.type === "application/pdf") {
      const parser = new PDFParse({
        data: buffer,
      });

      const result = await parser.getText();

      extractedText = result.text;

      await parser.destroy();
    }

    if (
      file.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      const result = await mammoth.extractRawText({
        buffer,
      });

      extractedText = result.value;
    }

    if (!extractedText.trim()) {
      return NextResponse.json(
        {
          error: "We couldn't extract any text from this resume.",
        },
        {
          status: 422,
        }
      );
    }

    const structuredData = parseResume(extractedText);

    return NextResponse.json({
      success: true,
      fileName: file.name,
      text: extractedText,
      resumeData: structuredData,
    });
  } catch (error) {
    console.error("Resume extraction error:", error);

    return NextResponse.json(
      {
        error: "Something went wrong while reading your resume.",
      },
      {
        status: 500,
      }
    );
  }
}
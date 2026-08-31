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

type Achievement = {
  id: number;
  title: string;
  description: string;
};

type Certification = {
  id: number;
  name: string;
  issuer: string;
  timeline: string;
};

type Award = {
  id: number;
  title: string;
  issuer: string;
  timeline: string;
};

type Publication = {
  id: number;
  title: string;
  publisher: string;
  description: string;
};

type Course = {
  id: number;
  name: string;
  provider: string;
  timeline: string;
};

type Volunteering = {
  id: number;
  role: string;
  organization: string;
  timeline: string;
  description: string;
};

type Leadership = {
  id: number;
  role: string;
  organization: string;
  description: string;
};

type Language = {
  id: number;
  name: string;
  proficiency: string;
};

type Interest = {
  id: number;
  name: string;
};

function cleanLine(line: string) {
  return line
    .replace(/[•●▪◦■□◆◇]/g, "")
    .replace(/\t/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanLines(text: string) {
  return text
    .replace(/\u0000/g, "")
    .split(/\r?\n/)
    .map(cleanLine)
    .filter(Boolean);
}

function normalizeText(text: string) {
  return cleanLine(text)
    .toLowerCase()
    .replace(/[:\-–—]/g, "")
    .trim();
}

const sectionKeywords = [
  "summary",
  "professional summary",
  "profile",
  "about",
  "about me",

  "experience",
  "work experience",
  "professional experience",
  "employment",
  "internships",
  "internship experience",

  "education",
  "academic background",
  "academic qualifications",

  "skills",
  "technical skills",
  "key skills",
  "core skills",

  "projects",
  "project experience",
  "academic projects",
  "personal projects",
  "key projects",

  "certifications",
  "certificates",
  "professional certifications",

  "achievements",
  "accomplishments",

  "awards",
  "honors",
  "honours",

  "publications",
  "research publications",

  "courses",
  "relevant courses",
  "coursework",

  "volunteering",
  "volunteer experience",
  "volunteer work",

  "leadership",
  "leadership experience",
  "positions of responsibility",

  "organizations",
  "organisations",

  "languages",
  "language proficiency",

  "interests",
  "hobbies",
];

function isSectionHeading(line: string) {
  const normalized = normalizeText(line);

  return sectionKeywords.some((keyword) => {
    const normalizedKeyword = normalizeText(keyword);

    return (
      normalized === normalizedKeyword ||
      normalized.startsWith(`${normalizedKeyword} `)
    );
  });
}

function findSection(lines: string[], keywords: string[]) {
  const startIndex = lines.findIndex((line) => {
    const normalized = normalizeText(line);

    return keywords.some((keyword) => {
      const normalizedKeyword = normalizeText(keyword);

      return (
        normalized === normalizedKeyword ||
        normalized.startsWith(`${normalizedKeyword} `)
      );
    });
  });

  if (startIndex === -1) {
    return [];
  }

  const result: string[] = [];

  for (let index = startIndex + 1; index < lines.length; index++) {
    if (isSectionHeading(lines[index])) {
      break;
    }

    const cleaned = cleanLine(lines[index]);

    if (cleaned) {
      result.push(cleaned);
    }
  }

  return result;
}

function splitListItems(lines: string[]) {
  return lines
    .flatMap((line) =>
      line
        .split(/[|•·;,]/)
        .map((item) => cleanLine(item))
        .filter(Boolean)
    )
    .filter((item) => item.length > 1);
}

function looksLikeDate(text: string) {
  const value = text.toLowerCase();

  return (
    /\b(19|20)\d{2}\b/.test(value) ||
    /\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)\b/i.test(
      value
    ) ||
    value.includes("present") ||
    value.includes("current") ||
    value.includes("ongoing")
  );
}

function looksLikeContactInfo(text: string) {
  return (
    text.includes("@") ||
    /\+?\d[\d\s()\-]{7,}/.test(text) ||
    text.includes("linkedin.com") ||
    text.includes("github.com")
  );
}

function looksLikeDescription(text: string) {
  return text.length > 120 || text.endsWith(".");
}

function extractFullName(lines: string[]) {
  for (const line of lines.slice(0, 10)) {
    const cleaned = cleanLine(line);

    if (
      cleaned.length >= 3 &&
      cleaned.length <= 60 &&
      /^[A-Za-zÀ-ÿ.'\-\s]+$/.test(cleaned) &&
      !isSectionHeading(cleaned)
    ) {
      const words = cleaned.split(/\s+/);

      if (words.length >= 2 && words.length <= 5) {
        return cleaned;
      }
    }
  }

  return lines[0] || "";
}

function extractHeadline(lines: string[], fullName: string) {
  const nameIndex = lines.findIndex(
    (line) => cleanLine(line) === cleanLine(fullName)
  );

  if (nameIndex === -1) {
    return "";
  }

  for (
    let index = nameIndex + 1;
    index <= Math.min(nameIndex + 5, lines.length - 1);
    index++
  ) {
    const line = cleanLine(lines[index]);

    if (
      line &&
      line.length < 100 &&
      !looksLikeContactInfo(line) &&
      !looksLikeDate(line) &&
      !isSectionHeading(line)
    ) {
      return line;
    }
  }

  return "";
}

function extractSummary(lines: string[]) {
  const summarySection = findSection(lines, [
    "summary",
    "professional summary",
    "profile",
    "about",
    "about me",
  ]);

  return summarySection.slice(0, 6).join(" ").slice(0, 800);
}

function extractSkills(lines: string[]) {
  const section = findSection(lines, [
    "skills",
    "technical skills",
    "key skills",
    "core skills",
  ]);

  return Array.from(
    new Set(
      splitListItems(section)
        .filter((skill) => skill.length > 1)
        .filter((skill) => skill.length < 60)
        .filter((skill) => !looksLikeDate(skill))
    )
  ).slice(0, 30);
}

function extractEducation(lines: string[]): Education[] {
  const section = findSection(lines, [
    "education",
    "academic background",
    "academic qualifications",
  ]);

  if (section.length === 0) {
    return [];
  }

  const education: Education[] = [];

  let index = 0;

  while (index < section.length) {
    const institution = section[index] || "";

    if (!institution) {
      index++;
      continue;
    }

    const degree = section[index + 1] || "";
    const possibleTimeline = section[index + 2] || "";

    const timeline = looksLikeDate(possibleTimeline)
      ? possibleTimeline
      : "";

    education.push({
      id: Date.now() + index,
      institution,
      degree,
      timeline,
    });

    index += timeline ? 3 : 2;
  }

  return education.slice(0, 6);
}

function extractProjects(lines: string[]): Project[] {
  const section = findSection(lines, [
    "projects",
    "project experience",
    "academic projects",
    "personal projects",
    "key projects",
  ]);

  if (section.length === 0) {
    return [];
  }

  const projects: Project[] = [];

  let currentProject: Project | null = null;

  section.forEach((line, index) => {
    if (
      line.length < 100 &&
      !looksLikeDate(line) &&
      !looksLikeContactInfo(line) &&
      !looksLikeDescription(line)
    ) {
      if (currentProject) {
        projects.push(currentProject);
      }

      currentProject = {
        id: Date.now() + 100 + index,
        title: line,
        role: "",
        technologies: "",
        description: "",
      };
    } else if (currentProject) {
      currentProject.description = [
        currentProject.description,
        line,
      ]
        .filter(Boolean)
        .join(" ");
    }
  });

  if (currentProject) {
    projects.push(currentProject);
  }

  return projects.slice(0, 8);
}

function extractExperience(lines: string[]): Experience[] {
  const section = findSection(lines, [
    "experience",
    "work experience",
    "professional experience",
    "employment",
    "internships",
    "internship experience",
  ]);

  if (section.length === 0) {
    return [];
  }

  const experiences: Experience[] = [];

  let index = 0;

  while (index < section.length) {
    const role = section[index];

    if (
      !role ||
      looksLikeDate(role) ||
      looksLikeDescription(role)
    ) {
      index++;
      continue;
    }

    const company = section[index + 1] || "";
    let timeline = "";
    let description = "";

    let nextIndex = index + 2;

    if (looksLikeDate(section[nextIndex] || "")) {
      timeline = section[nextIndex];
      nextIndex++;
    }

    const descriptionParts: string[] = [];

    while (
      nextIndex < section.length &&
      descriptionParts.length < 3 &&
      !isSectionHeading(section[nextIndex])
    ) {
      if (looksLikeDescription(section[nextIndex])) {
        descriptionParts.push(section[nextIndex]);
        nextIndex++;
      } else {
        break;
      }
    }

    description = descriptionParts.join(" ");

    experiences.push({
      id: Date.now() + 200 + index,
      role,
      company,
      timeline,
      description,
    });

    index = Math.max(nextIndex, index + 2);
  }

  return experiences.slice(0, 8);
}

function extractSimpleItems(
  lines: string[],
  keywords: string[],
  offset: number
) {
  return splitListItems(findSection(lines, keywords)).map(
    (item, index) => ({
      id: Date.now() + offset + index,
      item,
    })
  );
}

function parseResume(text: string) {
  const lines = cleanLines(text);

  const fullName = extractFullName(lines);

  const nameIndex = lines.findIndex(
    (line) => cleanLine(line) === cleanLine(fullName)
  );

  const headline = extractHeadline(lines, fullName);

  let about = extractSummary(lines);

  if (!about && nameIndex !== -1) {
    const introLines = lines
      .slice(nameIndex + 1, nameIndex + 8)
      .filter((line) => line !== headline)
      .filter((line) => !looksLikeContactInfo(line))
      .filter((line) => !looksLikeDate(line))
      .filter((line) => !isSectionHeading(line));

    about = introLines.join(" ").slice(0, 800);
  }

  const achievements: Achievement[] = extractSimpleItems(
    lines,
    ["achievements", "accomplishments"],
    300
  ).map(({ id, item }) => ({
    id,
    title: item,
    description: "",
  }));

  const certifications: Certification[] = extractSimpleItems(
    lines,
    ["certifications", "certificates", "professional certifications"],
    400
  ).map(({ id, item }) => ({
    id,
    name: item,
    issuer: "",
    timeline: "",
  }));

  const awards: Award[] = extractSimpleItems(
    lines,
    ["awards", "honors", "honours"],
    500
  ).map(({ id, item }) => ({
    id,
    title: item,
    issuer: "",
    timeline: "",
  }));

  const publications: Publication[] = extractSimpleItems(
    lines,
    ["publications", "research publications"],
    600
  ).map(({ id, item }) => ({
    id,
    title: item,
    publisher: "",
    description: "",
  }));

  const courses: Course[] = extractSimpleItems(
    lines,
    ["courses", "relevant courses", "coursework"],
    700
  ).map(({ id, item }) => ({
    id,
    name: item,
    provider: "",
    timeline: "",
  }));

  const volunteering: Volunteering[] = [];

  const volunteeringSection = findSection(lines, [
    "volunteering",
    "volunteer experience",
    "volunteer work",
  ]);

  for (let index = 0; index < volunteeringSection.length; index += 4) {
    const role = volunteeringSection[index] || "";

    if (role) {
      volunteering.push({
        id: Date.now() + 800 + index,
        role,
        organization: volunteeringSection[index + 1] || "",
        timeline: volunteeringSection[index + 2] || "",
        description: volunteeringSection[index + 3] || "",
      });
    }
  }

  const leadership: Leadership[] = [];

  const leadershipSection = findSection(lines, [
    "leadership",
    "leadership experience",
    "positions of responsibility",
    "organizations",
    "organisations",
  ]);

  for (let index = 0; index < leadershipSection.length; index += 3) {
    const role = leadershipSection[index] || "";

    if (role) {
      leadership.push({
        id: Date.now() + 900 + index,
        role,
        organization: leadershipSection[index + 1] || "",
        description: leadershipSection[index + 2] || "",
      });
    }
  }

  const languages: Language[] = extractSimpleItems(
    lines,
    ["languages", "language proficiency"],
    1000
  ).map(({ id, item }) => ({
    id,
    name: item,
    proficiency: "",
  }));

  const interests: Interest[] = extractSimpleItems(
    lines,
    ["interests", "hobbies"],
    1100
  ).map(({ id, item }) => ({
    id,
    name: item,
  }));

  return {
    slug: "",
    rawText: text,
    fullName,
    headline,
    about,
    skills: extractSkills(lines),
    experiences: extractExperience(lines),
    projects: extractProjects(lines),
    education: extractEducation(lines),
    achievements,
    certifications,
    awards,
    publications,
    courses,
    volunteering,
    leadership,
    languages,
    interests,
    customSections: [],
  };
}

export async function POST(request: Request) {
  let parser: PDFParse | null = null;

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

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    const isDocx =
      file.type ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      file.name.toLowerCase().endsWith(".docx");

    if (!isPdf && !isDocx) {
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

    if (isPdf) {
      parser = new PDFParse({
        data: buffer,
      });

      const result = await parser.getText();

      extractedText = result.text || "";
    }

    if (isDocx) {
      const result = await mammoth.extractRawText({
        buffer,
      });

      extractedText = result.value || "";
    }

    extractedText = extractedText
      .replace(/\u0000/g, "")
      .replace(/\r\n/g, "\n")
      .replace(/\r/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    if (!extractedText) {
      return NextResponse.json(
        {
          error:
            "We couldn't extract any text from this resume. Please try another PDF or DOCX file.",
        },
        {
          status: 422,
        }
      );
    }

    const resumeData = parseResume(extractedText);

    console.log("\n========== RESUME EXTRACTION ==========");
    console.log("File:", file.name);
    console.log("Name:", resumeData.fullName);
    console.log("Skills:", resumeData.skills.length);
    console.log("Experience:", resumeData.experiences.length);
    console.log("Projects:", resumeData.projects.length);
    console.log("Education:", resumeData.education.length);
    console.log("=======================================\n");

    return NextResponse.json({
      success: true,
      fileName: file.name,
      text: extractedText,
      resumeData,
    });
  } catch (error) {
    console.error("Resume extraction error:", error);

    return NextResponse.json(
      {
        error:
          "Something went wrong while reading your resume. Please check the development server terminal.",
      },
      {
        status: 500,
      }
    );
  } finally {
    if (parser) {
      try {
        await parser.destroy();
      } catch {
        // Ignore cleanup errors.
      }
    }
  }
}
import type {
  Education,
  Experience,
  Project,
  ResumeData,
} from "@/store/resume-store";

function cleanLine(line: string) {
  return line
    .replace(/[•●▪◦]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function normalize(line: string) {
  return cleanLine(line)
    .toLowerCase()
    .replace(/[:\-]/g, "")
    .trim();
}

function isLikelyHeading(line: string) {
  const headings = [
    "summary",
    "professional summary",
    "profile",
    "about",
    "about me",
    "skills",
    "technical skills",
    "key skills",
    "experience",
    "work experience",
    "professional experience",
    "employment",
    "projects",
    "personal projects",
    "academic projects",
    "key projects",
    "education",
    "academic background",
    "certifications",
    "achievements",
  ];

  return headings.includes(normalize(line));
}

function findSection(
  lines: string[],
  possibleHeadings: string[]
): string[] {
  const normalizedHeadings = possibleHeadings.map(normalize);

  const startIndex = lines.findIndex((line) =>
    normalizedHeadings.includes(normalize(line))
  );

  if (startIndex === -1) {
    return [];
  }

  const sectionLines: string[] = [];

  for (let i = startIndex + 1; i < lines.length; i++) {
    if (isLikelyHeading(lines[i])) {
      break;
    }

    const cleaned = cleanLine(lines[i]);

    if (cleaned) {
      sectionLines.push(cleaned);
    }
  }

  return sectionLines;
}

function looksLikeDate(line: string) {
  const value = line.toLowerCase();

  const monthPattern =
    /(january|february|march|april|may|june|july|august|september|october|november|december)/i;

  const yearPattern = /\b(19|20)\d{2}\b/;

  return (
    monthPattern.test(value) ||
    yearPattern.test(value) ||
    value.includes("present") ||
    value.includes("current") ||
    value.includes("ongoing")
  );
}

function looksLikeDescription(line: string) {
  return (
    line.length > 100 ||
    line.endsWith(".") ||
    line.includes("•")
  );
}

function extractSkills(lines: string[]) {
  const section = findSection(lines, [
    "skills",
    "technical skills",
    "key skills",
  ]);

  if (section.length === 0) {
    return [];
  }

  const skillsText = section.join(", ");

  const skills = skillsText
    .split(/[,|/•·\n]+/)
    .map((skill) => skill.trim())
    .filter((skill) => skill.length > 0)
    .filter((skill) => skill.length < 50);

  return [...new Set(skills)];
}

function extractSummary(lines: string[]) {
  const section = findSection(lines, [
    "summary",
    "professional summary",
    "profile",
    "about",
    "about me",
  ]);

  return section.slice(0, 5).join(" ");
}

function extractFullName(lines: string[]) {
  const ignoredWords = [
    "resume",
    "curriculum vitae",
    "professional summary",
    "skills",
  ];

  for (const line of lines.slice(0, 8)) {
    const cleaned = cleanLine(line);

    if (
      cleaned.length > 2 &&
      cleaned.length < 60 &&
      /^[A-Za-z\s.'-]+$/.test(cleaned) &&
      !ignoredWords.includes(cleaned.toLowerCase())
    ) {
      const wordCount = cleaned.split(" ").length;

      if (wordCount >= 2 && wordCount <= 5) {
        return cleaned;
      }
    }
  }

  return "";
}

function extractHeadline(lines: string[], fullName: string) {
  const nameIndex = lines.findIndex(
    (line) => cleanLine(line) === fullName
  );

  if (nameIndex === -1) {
    return "";
  }

  for (let i = nameIndex + 1; i <= nameIndex + 3; i++) {
    const line = cleanLine(lines[i] || "");

    if (
      line &&
      line.length < 100 &&
      !line.includes("@") &&
      !/\d{10}/.test(line) &&
      !looksLikeDate(line)
    ) {
      return line;
    }
  }

  return "";
}

function extractExperience(lines: string[]): Experience[] {
  const section = findSection(lines, [
    "experience",
    "work experience",
    "professional experience",
    "employment",
  ]);

  if (section.length === 0) {
    return [];
  }

  const experiences: Experience[] = [];
  let index = 0;

  while (index < section.length) {
    const titleLine = section[index];

    if (
      !titleLine ||
      looksLikeDate(titleLine) ||
      looksLikeDescription(titleLine)
    ) {
      index++;
      continue;
    }

    let role = titleLine;
    let company = "";
    let timeline = "";
    const descriptionLines: string[] = [];

    if (role.includes("|")) {
      const parts = role.split("|").map((item) => item.trim());

      role = parts[0] || "";
      company = parts.slice(1).join(" | ");
    }

    index++;

    if (
      index < section.length &&
      looksLikeDate(section[index])
    ) {
      timeline = section[index];
      index++;
    } else if (
      index < section.length &&
      !looksLikeDescription(section[index]) &&
      !looksLikeDate(section[index])
    ) {
      if (!company) {
        company = section[index];
        index++;
      }

      if (
        index < section.length &&
        looksLikeDate(section[index])
      ) {
        timeline = section[index];
        index++;
      }
    }

    while (index < section.length) {
      const currentLine = section[index];

      if (
        index + 1 < section.length &&
        !looksLikeDescription(currentLine) &&
        (looksLikeDate(section[index + 1]) ||
          currentLine.includes("|"))
      ) {
        break;
      }

      if (
        !looksLikeDescription(currentLine) &&
        currentLine.includes("|")
      ) {
        break;
      }

      descriptionLines.push(currentLine);
      index++;
    }

    experiences.push({
      id: Date.now() + index,
      role,
      company,
      timeline,
      description: descriptionLines.join(" "),
    });
  }

  return experiences.slice(0, 6);
}

function extractProjects(lines: string[]): Project[] {
  const section = findSection(lines, [
    "projects",
    "personal projects",
    "academic projects",
    "key projects",
  ]);

  if (section.length === 0) {
    return [];
  }

  const projects: Project[] = [];
  let currentProject: Project | null = null;

  section.forEach((line, index) => {
    const looksLikeProjectTitle =
      line.length > 3 &&
      line.length < 100 &&
      !looksLikeDate(line) &&
      !looksLikeDescription(line);

    if (looksLikeProjectTitle) {
      if (currentProject) {
        projects.push(currentProject);
      }

      currentProject = {
        id: Date.now() + index,
        title: line,
        role: "",
        technologies: "",
        description: "",
      };

      return;
    }

    if (currentProject) {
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

  return projects.slice(0, 6);
}

function extractEducation(lines: string[]): Education[] {
  const section = findSection(lines, [
    "education",
    "academic background",
  ]);

  if (section.length === 0) {
    return [];
  }

  const education: Education[] = [];

  let index = 0;

  while (index < section.length) {
    const institution = section[index] || "";
    const degree = section[index + 1] || "";

    let timeline = "";

    if (looksLikeDate(section[index + 2] || "")) {
      timeline = section[index + 2];
      index += 3;
    } else {
      index += 2;
    }

    if (institution) {
      education.push({
        id: Date.now() + index,
        institution,
        degree,
        timeline,
      });
    }
  }

  return education.slice(0, 5);
}

export function parseResume(rawText: string): ResumeData {
  const lines = rawText
    .split(/\r?\n/)
    .map(cleanLine)
    .filter(Boolean);

  const fullName = extractFullName(lines);
  const headline = extractHeadline(lines, fullName);
  const about = extractSummary(lines);
  const skills = extractSkills(lines);
  const experiences = extractExperience(lines);
  const projects = extractProjects(lines);
  const education = extractEducation(lines);

  return {
    rawText,
    fullName,
    headline,
    about,
    skills,
    experiences,
    projects,
    education,
  };
}
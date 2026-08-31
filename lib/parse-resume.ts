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
.replace(/[:-–—]/g, "")
.replace(/\s+/g, " ")
.trim();
}

const SECTION_HEADINGS = [
"summary",
"professional summary",
"profile",
"about",
"about me",

"skills",
"technical skills",
"key skills",
"core skills",
"professional skills",

"experience",
"work experience",
"professional experience",
"employment",
"internships",
"internship experience",

"projects",
"personal projects",
"academic projects",
"key projects",

"education",
"academic background",
"academic qualifications",

"certifications",
"certificates",
"professional certifications",

"achievements",
"accomplishments",

"awards",
"honors",
"honours",

"publications",

"courses",
"coursework",
"relevant coursework",

"volunteering",
"volunteer experience",
"volunteer work",

"leadership",
"leadership experience",
"positions of responsibility",

"languages",
"language proficiency",

"interests",
"hobbies",
];

function isLikelyHeading(line: string) {
return SECTION_HEADINGS.includes(normalize(line));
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

return (
/\b(19|20)\d{2}\b/.test(value) ||
value.includes("present") ||
value.includes("current") ||
value.includes("ongoing")
);
}

function looksLikeContact(line: string) {
return (
line.includes("@") ||
/\?\d[\d\s()-]{7,}/.test(line) ||
line.toLowerCase().includes("linkedin") ||
line.toLowerCase().includes("github") ||
line.toLowerCase().includes("portfolio")
);
}

function looksLikeDescription(line: string) {
return line.length > 100 || line.endsWith(".");
}

function extractFullName(lines: string[]) {
for (const line of lines.slice(0, 10)) {
const cleaned = cleanLine(line);


if (
  cleaned.length > 2 &&
  cleaned.length < 60 &&
  /^[A-Za-z\s.'-]+$/.test(cleaned)
) {
  const wordCount = cleaned.split(/\s+/).length;

  if (
    wordCount >= 2 &&
    wordCount <= 5 &&
    !isLikelyHeading(cleaned) &&
    !looksLikeContact(cleaned)
  ) {
    return cleaned;
  }
}


}

return lines[0] || "";
}

function extractHeadline(lines: string[], fullName: string) {
const nameIndex = lines.findIndex(
(line) => cleanLine(line) === fullName
);

if (nameIndex === -1) {
return "";
}

for (let i = nameIndex + 1; i <= nameIndex + 5; i++) {
const line = cleanLine(lines[i] || "");


if (
  line &&
  line.length < 100 &&
  !looksLikeContact(line) &&
  !looksLikeDate(line) &&
  !isLikelyHeading(line)
) {
  return line;
}


}

return "";
}

function extractSummary(lines: string[]) {
const section = findSection(lines, [
"summary",
"professional summary",
"profile",
"about",
"about me",
]);

if (section.length > 0) {
return section.slice(0, 6).join(" ");
}

return "";
}

function extractSkills(lines: string[]) {
const section = findSection(lines, [
"skills",
"technical skills",
"key skills",
"core skills",
"professional skills",
]);

if (section.length === 0) {
return [];
}

const skills = section
.flatMap((line) =>
line.split(/[,|/•·;]+/)
)
.map((skill) => cleanLine(skill))
.filter((skill) => skill.length > 0)
.filter((skill) => skill.length < 50)
.filter((skill) => !looksLikeDate(skill));

return [...new Set(skills)].slice(0, 30);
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
  looksLikeContact(role)
) {
  index++;
  continue;
}

const company =
  section[index + 1] &&
  !looksLikeDescription(section[index + 1])
    ? section[index + 1]
    : "";

let timeline = "";
let description = "";

const possibleTimeline = section[index + 2] || "";

if (looksLikeDate(possibleTimeline)) {
  timeline = possibleTimeline;

  if (section[index + 3]) {
    description = section[index + 3];
  }

  index += 4;
} else if (looksLikeDate(section[index + 1] || "")) {
  timeline = section[index + 1];

  if (section[index + 2]) {
    description = section[index + 2];
  }

  index += 3;
} else {
  description = section[index + 2] || "";
  index += 3;
}

if (role) {
  experiences.push({
    id: Date.now() + index,
    role,
    company,
    timeline,
    description,
  });
}


}

return experiences.slice(0, 8);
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

let index = 0;

while (index < section.length) {
const title = section[index];

if (
  !title ||
  looksLikeDate(title) ||
  looksLikeContact(title)
) {
  index++;
  continue;
}

const nextLine = section[index + 1] || "";
const thirdLine = section[index + 2] || "";

let technologies = "";
let description = "";

if (
  nextLine.includes(",") ||
  nextLine.includes("|") ||
  nextLine.includes("Python") ||
  nextLine.includes("Java") ||
  nextLine.includes("SQL") ||
  nextLine.includes("React")
) {
  technologies = nextLine;
  description = thirdLine;
  index += 3;
} else {
  description = nextLine;
  index += 2;
}

projects.push({
  id: Date.now() + index,
  title,
  role: "",
  technologies,
  description,
});


}

return projects.slice(0, 8);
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

let timeline = "";

if (looksLikeDate(section[index + 2] || "")) {
  timeline = section[index + 2];
  index += 3;
} else if (looksLikeDate(degree)) {
  timeline = degree;
  index += 2;
} else {
  index += 2;
}

education.push({
  id: Date.now() + index,
  institution,
  degree: looksLikeDate(degree) ? "" : degree,
  timeline,
});

}

return education.slice(0, 6);
}

function extractSimpleList(
lines: string[],
headings: string[]
) {
const section = findSection(lines, headings);

return section
.flatMap((line) => line.split(/[,|•·;]+/))
.map(cleanLine)
.filter(Boolean);
}

export function parseResume(rawText: string): ResumeData {
const lines = rawText
.split(/\r?\n/)
.map(cleanLine)
.filter(Boolean);

const fullName = extractFullName(lines);

const achievements = extractSimpleList(lines, [
"achievements",
"accomplishments",
]).map((title, index) => ({
id: Date.now() + 3000 + index,
title,
description: "",
}));

const certifications = extractSimpleList(lines, [
"certifications",
"certificates",
"professional certifications",
]).map((name, index) => ({
id: Date.now() + 4000 + index,
name,
issuer: "",
timeline: "",
}));

const awards = extractSimpleList(lines, [
"awards",
"honors",
"honours",
]).map((title, index) => ({
id: Date.now() + 5000 + index,
title,
issuer: "",
timeline: "",
}));

const publications = extractSimpleList(lines, [
"publications",
]).map((title, index) => ({
id: Date.now() + 6000 + index,
title,
publisher: "",
description: "",
}));

const courses = extractSimpleList(lines, [
"courses",
"coursework",
"relevant coursework",
]).map((name, index) => ({
id: Date.now() + 7000 + index,
name,
provider: "",
timeline: "",
}));

const languages = extractSimpleList(lines, [
"languages",
"language proficiency",
]).map((name, index) => ({
id: Date.now() + 8000 + index,
name,
proficiency: "",
}));

const interests = extractSimpleList(lines, [
"interests",
"hobbies",
]).map((name, index) => ({
id: Date.now() + 9000 + index,
name,
}));

return {
slug: "",
rawText,

fullName,

headline: extractHeadline(lines, fullName),

about: extractSummary(lines),

skills: extractSkills(lines),

experiences: extractExperience(lines),

projects: extractProjects(lines),

education: extractEducation(lines),

achievements,

certifications,

awards,

publications,

courses,

volunteering: [],

leadership: [],

languages,

interests,

customSections: [],


};
}

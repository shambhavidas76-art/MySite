import { jsPDF } from "jspdf";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

/**
 * Generates and downloads a crisp vector PDF resume from structured portfolio data.
 */
export function generateResumePdf(): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 44;
  const contentWidth = pageWidth - marginX * 2;
  let y = 48;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 44) {
      doc.addPage();
      y = 48;
    }
  };

  const drawRule = (color: [number, number, number] = [11, 11, 11], thickness = 1) => {
    doc.setDrawColor(...color);
    doc.setLineWidth(thickness);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 12;
  };

  const drawSectionTitle = (label: string) => {
    ensureSpace(36);
    y += 6;
    doc.setFont("courier", "bold");
    doc.setFontSize(9);
    doc.setTextColor(208, 23, 23);
    doc.text(label.toUpperCase(), marginX, y);
    y += 6;
    drawRule([11, 11, 11], 0.8);
  };

  // Header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(11, 11, 11);
  doc.text(personal.name.toUpperCase(), marginX, y);
  y += 16;

  doc.setFont("courier", "normal");
  doc.setFontSize(9);
  doc.setTextColor(74, 74, 70);
  doc.text(
    `UNDERGRADUATE ENGINEER // ${personal.college.toUpperCase()} // ${personal.location.toUpperCase()}`,
    marginX,
    y
  );
  y += 14;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(11, 11, 11);
  doc.text(
    `${personal.email}   |   ${personal.phone}   |   github.com/shambhavidas76-art   |   linkedin.com/in/shambhavi-d-ba56093a1`,
    marginX,
    y
  );
  y += 12;
  drawRule([208, 23, 23], 1.5);

  // Summary
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(35, 35, 35);
  const bioLines = doc.splitTextToSize(
    "Undergraduate engineering student focused on systems, natural language pipelines, developer tooling protocols (MCP), and algorithmic problem solving in modern C++ and TypeScript.",
    contentWidth
  );
  doc.text(bioLines, marginX, y);
  y += bioLines.length * 13 + 6;

  // Education
  drawSectionTitle("01 // Education & Academic Record");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(11, 11, 11);
  doc.text(`${personal.college} — B.Tech Computer Science & Engineering`, marginX, y);
  doc.setFont("courier", "bold");
  doc.setFontSize(9.5);
  doc.text(`CGPA: ${personal.cgpa} / 10.0`, pageWidth - marginX, y, { align: "right" });
  y += 14;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(74, 74, 70);
  doc.text(
    `Semester 1 SGPA: ${personal.sem1} (Perfect Score)   |   Semester 2 SGPA: ${personal.sem2}`,
    marginX,
    y
  );
  y += 14;
  const coursework =
    "Core Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems & Architecture.";
  const courseworkLines = doc.splitTextToSize(coursework, contentWidth);
  doc.setTextColor(35, 35, 35);
  doc.text(courseworkLines, marginX, y);
  y += courseworkLines.length * 12 + 8;

  // Technical Skills
  drawSectionTitle("02 // Technical Stack & Inquiries");
  for (const group of skillGroups) {
    ensureSpace(28);
    const itemsText = group.items.map((item) => item.name).join(" · ");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(11, 11, 11);
    doc.text(`${group.category}:`, marginX, y);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(45, 45, 45);
    const labelWidth = doc.getTextWidth(`${group.category}: `) + 4;
    const wrapped = doc.splitTextToSize(itemsText, contentWidth - labelWidth);
    doc.text(wrapped, marginX + labelWidth, y);
    y += Math.max(wrapped.length, 1) * 13 + 3;
  }

  // Projects
  drawSectionTitle("03 // Selected Engineering Projects");
  for (const project of projects) {
    ensureSpace(64);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(11, 11, 11);
    doc.text(`${project.name}`, marginX, y);

    doc.setFont("courier", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(74, 74, 70);
    doc.text(`${project.category}  |  ${project.year}`, pageWidth - marginX, y, {
      align: "right",
    });
    y += 13;

    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.setTextColor(74, 74, 70);
    doc.text(project.tech.join(" · "), marginX, y);
    y += 13;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(35, 35, 35);
    const descLines = doc.splitTextToSize(project.description, contentWidth);
    doc.text(descLines, marginX, y);
    y += descLines.length * 12 + 3;

    for (const highlight of project.highlights.slice(0, 2)) {
      ensureSpace(16);
      const bulletLines = doc.splitTextToSize(`- ${highlight}`, contentWidth - 10);
      doc.setFontSize(9);
      doc.text(bulletLines, marginX + 8, y);
      y += bulletLines.length * 11.5;
    }
    y += 8;
  }

  doc.save(personal.resumeFilename);
}

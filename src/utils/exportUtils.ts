import { ResumeData } from '../types';

// Convert ResumeData to formatted Plain Text (Ideal for ATS copy-paste)
export function resumeToPlainText(data: ResumeData): string {
  const { personalInfo, workExperience, education, skills, projects, certifications } = data;
  const lines: string[] = [];

  // Header
  lines.push(personalInfo.fullName.toUpperCase());
  if (personalInfo.jobTitle) lines.push(personalInfo.jobTitle);

  const contactParts = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.linkedin,
    personalInfo.github,
    personalInfo.website
  ].filter(Boolean);
  if (contactParts.length > 0) lines.push(contactParts.join(' | '));

  lines.push('\n' + '='.repeat(50));

  // Summary
  if (personalInfo.summary) {
    lines.push('\nPROFESSIONAL SUMMARY');
    lines.push('-'.repeat(30));
    lines.push(personalInfo.summary);
  }

  // Experience
  if (workExperience && workExperience.length > 0) {
    lines.push('\nWORK EXPERIENCE');
    lines.push('-'.repeat(30));
    workExperience.forEach((exp) => {
      const dates = `${exp.startDate} – ${exp.current ? 'Present' : exp.endDate}`;
      lines.push(`${exp.position} | ${exp.company} (${exp.location})`);
      lines.push(`Dates: ${dates}`);
      if (exp.highlights && exp.highlights.length > 0) {
        exp.highlights.forEach((h) => {
          if (h.trim()) lines.push(` • ${h.trim()}`);
        });
      }
      lines.push('');
    });
  }

  // Education
  if (education && education.length > 0) {
    lines.push('EDUCATION');
    lines.push('-'.repeat(30));
    education.forEach((edu) => {
      const dates = `${edu.startDate} – ${edu.endDate}`;
      lines.push(`${edu.degree} in ${edu.fieldOfStudy} | ${edu.institution}`);
      lines.push(`Location: ${edu.location} | Dates: ${dates}`);
      if (edu.gpa) lines.push(`GPA: ${edu.gpa}`);
      if (edu.honors) lines.push(`Honors: ${edu.honors}`);
      lines.push('');
    });
  }

  // Skills
  lines.push('SKILLS');
  lines.push('-'.repeat(30));
  if (skills.technical && skills.technical.length > 0) {
    lines.push(`Technical Skills: ${skills.technical.join(', ')}`);
  }
  if (skills.soft && skills.soft.length > 0) {
    lines.push(`Soft Skills: ${skills.soft.join(', ')}`);
  }
  if (skills.tools && skills.tools.length > 0) {
    lines.push(`Tools & Technologies: ${skills.tools.join(', ')}`);
  }
  if (skills.languages && skills.languages.length > 0) {
    lines.push(`Languages: ${skills.languages.join(', ')}`);
  }
  lines.push('');

  // Projects
  if (projects && projects.length > 0) {
    lines.push('PROJECTS');
    lines.push('-'.repeat(30));
    projects.forEach((proj) => {
      lines.push(`${proj.name}${proj.link ? ` (${proj.link})` : ''}`);
      if (proj.description) lines.push(proj.description);
      if (proj.techStack && proj.techStack.length > 0) {
        lines.push(`Technologies: ${proj.techStack.join(', ')}`);
      }
      if (proj.highlights && proj.highlights.length > 0) {
        proj.highlights.forEach((h) => {
          if (h.trim()) lines.push(` • ${h.trim()}`);
        });
      }
      lines.push('');
    });
  }

  // Certifications
  if (certifications && certifications.length > 0) {
    lines.push('CERTIFICATIONS');
    lines.push('-'.repeat(30));
    certifications.forEach((cert) => {
      lines.push(`${cert.name} – ${cert.issuer} (${cert.date})`);
    });
  }

  return lines.join('\n');
}

// Convert ResumeData to Markdown format
export function resumeToMarkdown(data: ResumeData): string {
  const { personalInfo, workExperience, education, skills, projects, certifications } = data;
  const lines: string[] = [];

  lines.push(`# ${personalInfo.fullName}`);
  if (personalInfo.jobTitle) lines.push(`### ${personalInfo.jobTitle}`);

  const contacts = [
    personalInfo.email ? `📧 ${personalInfo.email}` : '',
    personalInfo.phone ? `📱 ${personalInfo.phone}` : '',
    personalInfo.location ? `📍 ${personalInfo.location}` : '',
    personalInfo.linkedin ? `🔗 [LinkedIn](https://${personalInfo.linkedin.replace(/^https?:\/\//, '')})` : '',
    personalInfo.github ? `💻 [GitHub](https://${personalInfo.github.replace(/^https?:\/\//, '')})` : ''
  ].filter(Boolean);

  if (contacts.length > 0) lines.push(contacts.join(' | ') + '\n');

  if (personalInfo.summary) {
    lines.push('## Professional Summary');
    lines.push(personalInfo.summary + '\n');
  }

  if (workExperience && workExperience.length > 0) {
    lines.push('## Work Experience');
    workExperience.forEach((exp) => {
      lines.push(`### ${exp.position} — **${exp.company}**`);
      lines.push(`*${exp.startDate} – ${exp.current ? 'Present' : exp.endDate} | ${exp.location}*`);
      if (exp.highlights) {
        exp.highlights.forEach((h) => {
          if (h.trim()) lines.push(`- ${h.trim()}`);
        });
      }
      lines.push('');
    });
  }

  if (education && education.length > 0) {
    lines.push('## Education');
    education.forEach((edu) => {
      lines.push(`### ${edu.degree} in ${edu.fieldOfStudy}`);
      lines.push(`**${edu.institution}** | *${edu.startDate} – ${edu.endDate} | ${edu.location}*`);
      if (edu.gpa) lines.push(`- **GPA:** ${edu.gpa}`);
      lines.push('');
    });
  }

  lines.push('## Skills & Competencies');
  if (skills.technical.length > 0) lines.push(`- **Technical:** ${skills.technical.join(', ')}`);
  if (skills.soft.length > 0) lines.push(`- **Soft Skills:** ${skills.soft.join(', ')}`);
  if (skills.tools.length > 0) lines.push(`- **Tools:** ${skills.tools.join(', ')}`);
  lines.push('');

  if (projects && projects.length > 0) {
    lines.push('## Projects');
    projects.forEach((p) => {
      lines.push(`### ${p.name}`);
      if (p.description) lines.push(p.description);
      if (p.highlights) {
        p.highlights.forEach((h) => lines.push(`- ${h}`));
      }
      lines.push('');
    });
  }

  if (certifications && certifications.length > 0) {
    lines.push('## Certifications');
    certifications.forEach((c) => {
      lines.push(`- **${c.name}** — ${c.issuer} (${c.date})`);
    });
  }

  return lines.join('\n');
}

// Download helper
export function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

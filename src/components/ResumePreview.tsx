import React from 'react';
import { ResumeData, ResumeSettings } from '../types';
import { Mail, Phone, MapPin, Linkedin, Github, Globe, ExternalLink } from 'lucide-react';

interface ResumePreviewProps {
  data: ResumeData;
  settings: ResumeSettings;
  printMode?: boolean;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, settings, printMode = false }) => {
  const { personalInfo, workExperience, education, skills, projects, certifications, customSections } = data;
  const { template, primaryColor, fontFamily, fontSize, lineSpacing } = settings;

  // Font family classes
  const fontClass =
    fontFamily === 'serif'
      ? 'font-serif'
      : fontFamily === 'mono'
      ? 'font-mono'
      : 'font-sans';

  // Font size classes
  const sizeClass =
    fontSize === 'compact'
      ? 'text-xs'
      : fontSize === 'spacious'
      ? 'text-base'
      : 'text-sm';

  const spacingClass =
    lineSpacing === 'tight'
      ? 'space-y-3'
      : lineSpacing === 'relaxed'
      ? 'space-y-6'
      : 'space-y-4.5';

  return (
    <div
      id="printable-resume"
      className={`bg-white text-slate-900 shadow-xl border border-slate-200/80 rounded-xl overflow-hidden transition-all duration-200 ${
        printMode ? 'w-full shadow-none border-none rounded-none p-0' : 'p-8 md:p-10'
      } ${fontClass} ${sizeClass}`}
      style={{
        minHeight: printMode ? 'auto' : '1050px',
        color: '#1e293b'
      }}
    >
      {/* TEMPLATE 1: MODERN ACCENT */}
      {template === 'modern' && (
        <div className={spacingClass}>
          {/* Header */}
          <div className="border-b-2 pb-5" style={{ borderColor: primaryColor }}>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-1">
              {personalInfo.fullName || 'Your Full Name'}
            </h1>
            <p className="text-lg md:text-xl font-semibold mb-3" style={{ color: primaryColor }}>
              {personalInfo.jobTitle || 'Target Professional Role'}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600">
              {personalInfo.email && (
                <span className="inline-flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  {personalInfo.email}
                </span>
              )}
              {personalInfo.phone && (
                <span className="inline-flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  {personalInfo.phone}
                </span>
              )}
              {personalInfo.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {personalInfo.location}
                </span>
              )}
              {personalInfo.linkedin && (
                <span className="inline-flex items-center gap-1">
                  <Linkedin className="w-3.5 h-3.5 text-slate-400" />
                  {personalInfo.linkedin}
                </span>
              )}
              {personalInfo.github && (
                <span className="inline-flex items-center gap-1">
                  <Github className="w-3.5 h-3.5 text-slate-400" />
                  {personalInfo.github}
                </span>
              )}
              {personalInfo.website && (
                <span className="inline-flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-slate-400" />
                  {personalInfo.website}
                </span>
              )}
            </div>
          </div>

          {/* Summary */}
          {personalInfo.summary && (
            <div>
              <h2 className="text-sm font-bold tracking-wider uppercase mb-2 flex items-center gap-2" style={{ color: primaryColor }}>
                Professional Summary
              </h2>
              <p className="text-slate-700 leading-relaxed text-justify">{personalInfo.summary}</p>
            </div>
          )}

          {/* Experience */}
          {workExperience && workExperience.length > 0 && (
            <div>
              <h2 className="text-sm font-bold tracking-wider uppercase mb-3 border-b border-slate-200 pb-1" style={{ color: primaryColor }}>
                Work Experience
              </h2>
              <div className="space-y-4">
                {workExperience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap justify-between items-baseline mb-1">
                      <div>
                        <span className="font-bold text-slate-900 text-base">{exp.position}</span>
                        <span className="text-slate-600 font-medium"> — {exp.company}</span>
                      </div>
                      <div className="text-xs font-semibold text-slate-500">
                        {exp.startDate} – {exp.current ? 'Present' : exp.endDate} | {exp.location}
                      </div>
                    </div>
                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700">
                        {exp.highlights.filter(h => h.trim()).map((bullet, idx) => (
                          <li key={idx} className="leading-snug">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {(skills.technical.length > 0 || skills.soft.length > 0 || skills.tools.length > 0) && (
            <div>
              <h2 className="text-sm font-bold tracking-wider uppercase mb-2 border-b border-slate-200 pb-1" style={{ color: primaryColor }}>
                Skills & Competencies
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                {skills.technical.length > 0 && (
                  <div>
                    <span className="font-bold text-slate-800">Technical Skills: </span>
                    <span className="text-slate-700">{skills.technical.join(', ')}</span>
                  </div>
                )}
                {skills.tools.length > 0 && (
                  <div>
                    <span className="font-bold text-slate-800">Tools & Platforms: </span>
                    <span className="text-slate-700">{skills.tools.join(', ')}</span>
                  </div>
                )}
                {skills.soft.length > 0 && (
                  <div>
                    <span className="font-bold text-slate-800">Soft Skills: </span>
                    <span className="text-slate-700">{skills.soft.join(', ')}</span>
                  </div>
                )}
                {skills.languages.length > 0 && (
                  <div>
                    <span className="font-bold text-slate-800">Languages: </span>
                    <span className="text-slate-700">{skills.languages.join(', ')}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <div>
              <h2 className="text-sm font-bold tracking-wider uppercase mb-3 border-b border-slate-200 pb-1" style={{ color: primaryColor }}>
                Education
              </h2>
              <div className="space-y-2">
                {education.map((edu) => (
                  <div key={edu.id} className="flex justify-between items-baseline">
                    <div>
                      <span className="font-bold text-slate-900">{edu.degree} in {edu.fieldOfStudy}</span>
                      <div className="text-slate-600 font-medium">{edu.institution}</div>
                      {edu.gpa && <span className="text-xs text-slate-500 font-medium">GPA: {edu.gpa}</span>}
                    </div>
                    <div className="text-xs font-semibold text-slate-500 text-right">
                      {edu.startDate} – {edu.endDate}
                      <div>{edu.location}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <div>
              <h2 className="text-sm font-bold tracking-wider uppercase mb-2 border-b border-slate-200 pb-1" style={{ color: primaryColor }}>
                Key Projects
              </h2>
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-slate-900">{proj.name}</span>
                      {proj.link && <span className="text-xs text-slate-500 font-mono">{proj.link}</span>}
                    </div>
                    {proj.description && <p className="text-xs text-slate-600 mb-1">{proj.description}</p>}
                    {proj.highlights && proj.highlights.length > 0 && (
                      <ul className="list-disc list-outside ml-4 space-y-0.5 text-slate-700 text-xs">
                        {proj.highlights.filter(h => h.trim()).map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <div>
              <h2 className="text-sm font-bold tracking-wider uppercase mb-2 border-b border-slate-200 pb-1" style={{ color: primaryColor }}>
                Certifications
              </h2>
              <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-slate-700">
                {certifications.map((cert) => (
                  <li key={cert.id}>
                    <span className="font-bold text-slate-800">{cert.name}</span> — {cert.issuer} ({cert.date})
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* TEMPLATE 2: EXECUTIVE CLASSIC */}
      {template === 'executive' && (
        <div className={spacingClass}>
          <div className="text-center border-b pb-4 border-slate-300">
            <h1 className="text-3xl font-serif font-bold text-slate-900 tracking-wide uppercase mb-1">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            <p className="text-base font-medium tracking-widest text-slate-600 uppercase mb-2">
              {personalInfo.jobTitle || 'Executive Title'}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 text-xs text-slate-600">
              {personalInfo.location && <span>{personalInfo.location}</span>}
              {personalInfo.phone && <span>• {personalInfo.phone}</span>}
              {personalInfo.email && <span>• {personalInfo.email}</span>}
              {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
            </div>
          </div>

          {personalInfo.summary && (
            <div>
              <h2 className="text-xs font-bold tracking-widest uppercase border-b border-slate-300 pb-1 mb-2 text-slate-800">
                Executive Profile
              </h2>
              <p className="text-slate-700 leading-relaxed text-justify">{personalInfo.summary}</p>
            </div>
          )}

          {workExperience && workExperience.length > 0 && (
            <div>
              <h2 className="text-xs font-bold tracking-widest uppercase border-b border-slate-300 pb-1 mb-3 text-slate-800">
                Professional Leadership & Experience
              </h2>
              <div className="space-y-4">
                {workExperience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="font-bold text-slate-900 uppercase text-sm">{exp.position}</span>
                      <span className="text-xs text-slate-500 font-semibold">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 italic mb-1.5">
                      <span>{exp.company}</span>
                      <span>{exp.location}</span>
                    </div>
                    {exp.highlights && (
                      <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700">
                        {exp.highlights.filter(h => h.trim()).map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {education && education.length > 0 && (
            <div>
              <h2 className="text-xs font-bold tracking-widest uppercase border-b border-slate-300 pb-1 mb-2 text-slate-800">
                Education & Credentials
              </h2>
              {education.map((edu) => (
                <div key={edu.id} className="flex justify-between items-baseline text-xs mb-1">
                  <div>
                    <span className="font-bold text-slate-900">{edu.degree} in {edu.fieldOfStudy}</span>, {edu.institution}
                  </div>
                  <span className="text-slate-500">{edu.startDate} – {edu.endDate}</span>
                </div>
              ))}
            </div>
          )}

          {(skills.technical.length > 0 || skills.soft.length > 0) && (
            <div>
              <h2 className="text-xs font-bold tracking-widest uppercase border-b border-slate-300 pb-1 mb-2 text-slate-800">
                Core Competencies
              </h2>
              <p className="text-xs text-slate-700">
                {[...skills.technical, ...skills.soft, ...skills.tools].join(' • ')}
              </p>
            </div>
          )}
        </div>
      )}

      {/* TEMPLATE 3: MINIMALIST */}
      {template === 'minimalist' && (
        <div className={spacingClass}>
          <div>
            <h1 className="text-4xl font-light text-slate-900 tracking-tight mb-1">
              {personalInfo.fullName || 'First Last'}
            </h1>
            <p className="text-lg font-normal text-slate-500 mb-3">{personalInfo.jobTitle}</p>
            <div className="flex flex-wrap gap-4 text-xs text-slate-500 border-t border-slate-100 pt-2">
              {personalInfo.email && <span>{personalInfo.email}</span>}
              {personalInfo.phone && <span>{personalInfo.phone}</span>}
              {personalInfo.location && <span>{personalInfo.location}</span>}
              {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
            </div>
          </div>

          {personalInfo.summary && (
            <div className="py-2">
              <p className="text-slate-600 leading-relaxed">{personalInfo.summary}</p>
            </div>
          )}

          {workExperience && workExperience.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Experience</h2>
              <div className="space-y-4">
                {workExperience.map((exp) => (
                  <div key={exp.id} className="border-l-2 border-slate-200 pl-4 py-0.5">
                    <div className="font-medium text-slate-900 text-base">{exp.position}</div>
                    <div className="text-xs text-slate-500 mb-2">{exp.company} • {exp.startDate} – {exp.current ? 'Present' : exp.endDate}</div>
                    {exp.highlights && (
                      <ul className="space-y-1 text-xs text-slate-600">
                        {exp.highlights.filter(h => h.trim()).map((b, idx) => (
                          <li key={idx}>— {b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {education && education.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Education</h2>
              {education.map((edu) => (
                <div key={edu.id} className="text-xs text-slate-700">
                  <span className="font-medium">{edu.degree} in {edu.fieldOfStudy}</span> — {edu.institution} ({edu.startDate} – {edu.endDate})
                </div>
              ))}
            </div>
          )}

          {skills.technical.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Skills</h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.technical.map((s, idx) => (
                  <span key={idx} className="bg-slate-100 text-slate-700 text-xs px-2 py-0.5 rounded">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TEMPLATE 4: TECH SLEEK */}
      {template === 'tech' && (
        <div className={spacingClass}>
          <div className="bg-slate-900 text-white p-6 rounded-lg mb-4">
            <h1 className="text-3xl font-mono font-bold tracking-tight mb-1" style={{ color: primaryColor }}>
              {personalInfo.fullName || 'Developer Name'}
            </h1>
            <p className="text-base text-slate-300 font-mono mb-3">{personalInfo.jobTitle}</p>
            <div className="flex flex-wrap gap-3 text-xs text-slate-400 font-mono">
              {personalInfo.email && <span>mailto: {personalInfo.email}</span>}
              {personalInfo.github && <span>github: {personalInfo.github}</span>}
              {personalInfo.linkedin && <span>linkedin: {personalInfo.linkedin}</span>}
              {personalInfo.location && <span>location: {personalInfo.location}</span>}
            </div>
          </div>

          {personalInfo.summary && (
            <div className="border-l-4 pl-3 py-1 font-sans text-slate-700" style={{ borderColor: primaryColor }}>
              <p>{personalInfo.summary}</p>
            </div>
          )}

          {skills.technical.length > 0 && (
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">// Tech Stack</h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.technical.map((skill, idx) => (
                  <span key={idx} className="text-xs font-mono font-semibold px-2 py-1 rounded bg-slate-100 text-slate-800 border border-slate-200">
                    {skill}
                  </span>
                ))}
                {skills.tools.map((tool, idx) => (
                  <span key={idx} className="text-xs font-mono px-2 py-1 rounded bg-slate-50 text-slate-600 border border-slate-200">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}

          {workExperience && workExperience.length > 0 && (
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-3">// Experience Log</h2>
              <div className="space-y-4">
                {workExperience.map((exp) => (
                  <div key={exp.id} className="border-b border-slate-100 pb-3">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-slate-900">{exp.position} @ {exp.company}</span>
                      <span className="font-mono text-xs text-slate-400">{exp.startDate} :: {exp.current ? 'NOW' : exp.endDate}</span>
                    </div>
                    {exp.highlights && (
                      <ul className="list-disc ml-4 mt-2 space-y-1 text-xs text-slate-700">
                        {exp.highlights.filter(h => h.trim()).map((b, idx) => (
                          <li key={idx}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {projects && projects.length > 0 && (
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">// Featured Projects</h2>
              <div className="grid grid-cols-1 gap-3">
                {projects.map((p) => (
                  <div key={p.id} className="bg-slate-50 p-3 rounded border border-slate-200 text-xs">
                    <div className="flex justify-between font-bold text-slate-900 mb-1">
                      <span>{p.name}</span>
                      <span className="font-mono text-slate-500">{p.link}</span>
                    </div>
                    <p className="text-slate-600 mb-1">{p.description}</p>
                    {p.techStack && (
                      <div className="text-slate-500 font-mono text-[11px]">Stack: {p.techStack.join(', ')}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TEMPLATE 5: CLASSIC ATS SINGLE COLUMN */}
      {template === 'classic' && (
        <div className={spacingClass}>
          <div className="text-center border-b pb-3 border-slate-900">
            <h1 className="text-2xl font-bold uppercase text-slate-900 tracking-wider">
              {personalInfo.fullName || 'FULL NAME'}
            </h1>
            <p className="text-sm font-semibold text-slate-700 uppercase">
              {personalInfo.jobTitle}
            </p>
            <div className="text-xs text-slate-800 mt-1">
              {[personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.linkedin, personalInfo.github]
                .filter(Boolean)
                .join(' | ')}
            </div>
          </div>

          {personalInfo.summary && (
            <div>
              <h2 className="text-xs font-bold uppercase border-b border-slate-900 pb-0.5 mb-1.5 text-slate-900">
                SUMMARY
              </h2>
              <p className="text-xs leading-normal text-slate-800">{personalInfo.summary}</p>
            </div>
          )}

          {workExperience && workExperience.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase border-b border-slate-900 pb-0.5 mb-2 text-slate-900">
                EXPERIENCE
              </h2>
              <div className="space-y-3">
                {workExperience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between font-bold text-xs text-slate-900">
                      <span>{exp.company} - {exp.location}</span>
                      <span>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    <div className="text-xs italic font-semibold text-slate-800 mb-1">{exp.position}</div>
                    {exp.highlights && (
                      <ul className="list-disc list-outside ml-4 space-y-0.5 text-xs text-slate-800">
                        {exp.highlights.filter(h => h.trim()).map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {education && education.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase border-b border-slate-900 pb-0.5 mb-1.5 text-slate-900">
                EDUCATION
              </h2>
              {education.map((edu) => (
                <div key={edu.id} className="flex justify-between text-xs font-medium text-slate-900 mb-1">
                  <span>{edu.institution}, {edu.location} — <strong>{edu.degree} in {edu.fieldOfStudy}</strong></span>
                  <span>{edu.startDate} – {edu.endDate}</span>
                </div>
              ))}
            </div>
          )}

          {(skills.technical.length > 0 || skills.soft.length > 0) && (
            <div>
              <h2 className="text-xs font-bold uppercase border-b border-slate-900 pb-0.5 mb-1.5 text-slate-900">
                SKILLS
              </h2>
              <div className="text-xs text-slate-800 space-y-0.5">
                {skills.technical.length > 0 && <div><strong>Technical:</strong> {skills.technical.join(', ')}</div>}
                {skills.soft.length > 0 && <div><strong>Soft Skills:</strong> {skills.soft.join(', ')}</div>}
                {skills.tools.length > 0 && <div><strong>Tools:</strong> {skills.tools.join(', ')}</div>}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

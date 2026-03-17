// Modern Template — Clean two-column layout with subtle color accents

function formatDate(dateStr) {
  if (!dateStr) return '';
  const [year, month] = dateStr.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[parseInt(month, 10) - 1]} ${year}`;
}

export default function Modern({ data, variant = 'purple' }) {
  const { personalInfo, summary, workExperience, education, skills, projects, certifications, languages, customSections } = data;

  const palettes = {
    purple: { primary: '#7c3aed', light: '#f5f3ff', text: '#5b21b6', dot: '#ddd6fe' },
    teal:   { primary: '#0d9488', light: '#f0fdfa', text: '#0f766e', dot: '#99f6e4' },
  };
  const p = palettes[variant] || palettes.purple;

  const Dot = () => (
    <span className="inline-block w-2 h-2 rounded-full mr-2 shrink-0" style={{ backgroundColor: p.primary }} />
  );

  const Section = ({ title, children }) => (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-2">
        <Dot />
        <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: p.primary }}>{title}</h2>
      </div>
      {children}
    </div>
  );

  return (
    <div className="bg-white font-sans text-[11px] leading-relaxed" style={{ minHeight: '1123px' }}>
      {/* Top header band */}
      <div className="px-8 py-6" style={{ backgroundColor: p.light }}>
        <div className="flex items-center gap-5">
          {/* Photo */}
          {personalInfo.profileImage ? (
            <img
              src={personalInfo.profileImage}
              alt="Profile"
              className="w-20 h-20 rounded-2xl object-cover shadow-md shrink-0"
              style={{ border: `3px solid ${p.primary}` }}
            />
          ) : (
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shrink-0 shadow-md"
              style={{ backgroundColor: p.primary }}
            >
              {personalInfo.fullName?.charAt(0)?.toUpperCase() || '?'}
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 leading-tight">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            {(personalInfo.jobTitle || workExperience?.[0]?.position) && (
              <p className="text-sm font-semibold mt-0.5" style={{ color: p.primary }}>
                {personalInfo.jobTitle || workExperience[0].position}
              </p>
            )}
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-gray-600 text-[10px]">
              {personalInfo.email && <span>✉ {personalInfo.email}</span>}
              {personalInfo.phone && <span>📱 {personalInfo.phone}</span>}
              {personalInfo.address && <span>📍 {personalInfo.address}</span>}
              {personalInfo.linkedin && <span>🔗 {personalInfo.linkedin}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Body — two columns */}
      <div className="flex gap-0">
        {/* Left main */}
        <div className="flex-1 px-6 pt-5">
          {/* Summary */}
          {summary && (
            <Section title="About Me">
              <p className="text-gray-700 pl-4 border-l-2" style={{ borderColor: p.dot }}>{summary}</p>
            </Section>
          )}

          {/* Work Experience */}
          {workExperience?.some(e => e.company || e.position) && (
            <Section title="Experience">
              <div className="space-y-4 pl-1">
                {workExperience.filter(e => e.company || e.position).map((exp) => (
                  <div key={exp.id} className="relative pl-4 border-l-2" style={{ borderColor: p.dot }}>
                    <div
                      className="absolute -left-1.5 top-1 w-3 h-3 rounded-full"
                      style={{ backgroundColor: p.primary }}
                    />
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-bold text-gray-900">{exp.position}</div>
                        <div className="font-medium" style={{ color: p.text }}>{exp.company}</div>
                      </div>
                      <span className="text-gray-500 text-[10px] whitespace-nowrap ml-3 mt-0.5">
                        {formatDate(exp.startDate)}{exp.startDate && ' – '}
                        {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </span>
                    </div>
                    {exp.description && (
                      <div className="mt-1 text-gray-600 whitespace-pre-line">{exp.description}</div>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Projects */}
          {projects?.some(p2 => p2.name) && (
            <Section title="Projects">
              <div className="space-y-3 pl-1">
                {projects.filter(p2 => p2.name).map((proj) => (
                  <div key={proj.id} className="pl-4 border-l-2" style={{ borderColor: p.dot }}>
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-gray-900">{proj.name}</span>
                      {proj.link && <span className="text-[10px]" style={{ color: p.primary }}>{proj.link}</span>}
                    </div>
                    {proj.description && <div className="text-gray-600 mt-0.5">{proj.description}</div>}
                    {proj.technologies && (
                      <div className="mt-0.5 text-[10px] font-medium" style={{ color: p.text }}>{proj.technologies}</div>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Custom Sections */}
          {customSections?.filter(s => s.title).map((section) => (
            <Section key={section.id} title={section.title}>
              <div className="text-gray-600 whitespace-pre-line pl-4 border-l-2" style={{ borderColor: p.dot }}>
                {section.content}
              </div>
            </Section>
          ))}
        </div>

        {/* Right sidebar */}
        <div className="w-44 shrink-0 px-4 pt-5" style={{ backgroundColor: p.light + '80' }}>
          {/* Education */}
          {education?.some(e => e.institution) && (
            <div className="mb-5">
              <h3 className="text-[9px] font-bold uppercase tracking-widest mb-2" style={{ color: p.primary }}>
                Education
              </h3>
              <div className="space-y-3">
                {education.filter(e => e.institution).map((edu) => (
                  <div key={edu.id}>
                    <div className="font-bold text-gray-800 text-[10px]">{edu.institution}</div>
                    <div className="text-gray-600 text-[9px]">{[edu.degree, edu.field].filter(Boolean).join(' in ')}</div>
                    <div className="text-gray-500 text-[9px]">{formatDate(edu.endDate)}</div>
                    {edu.gpa && <div className="text-gray-500 text-[9px]">GPA: {edu.gpa}</div>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {skills?.length > 0 && (
            <div className="mb-5">
              <h3 className="text-[9px] font-bold uppercase tracking-widest mb-2" style={{ color: p.primary }}>
                Skills
              </h3>
              <div className="flex flex-wrap gap-1">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-1.5 py-0.5 rounded text-[8px] font-medium"
                    style={{ backgroundColor: p.dot, color: p.text }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages?.some(l => l.language) && (
            <div className="mb-5">
              <h3 className="text-[9px] font-bold uppercase tracking-widest mb-2" style={{ color: p.primary }}>
                Languages
              </h3>
              <div className="space-y-1">
                {languages.filter(l => l.language).map((l) => (
                  <div key={l.id} className="text-[9px]">
                    <span className="font-medium text-gray-800">{l.language}</span>
                    <span className="text-gray-500 ml-1">({l.proficiency})</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications?.some(c => c.name) && (
            <div className="mb-5">
              <h3 className="text-[9px] font-bold uppercase tracking-widest mb-2" style={{ color: p.primary }}>
                Certifications
              </h3>
              <div className="space-y-2">
                {certifications.filter(c => c.name).map((cert) => (
                  <div key={cert.id} className="text-[9px]">
                    <div className="font-medium text-gray-800">{cert.name}</div>
                    {cert.issuer && <div className="text-gray-500">{cert.issuer}</div>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

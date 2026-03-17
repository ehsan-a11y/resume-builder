// Creative Template — Bold stylish design, still readable and print-friendly

function formatDate(dateStr) {
  if (!dateStr) return '';
  const [year, month] = dateStr.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[parseInt(month, 10) - 1]} ${year}`;
}

export default function Creative({ data, variant = 'orange' }) {
  const { personalInfo, summary, workExperience, education, skills, projects, certifications, languages, customSections } = data;

  const palettes = {
    orange: {
      gradient: 'linear-gradient(135deg, #ea580c 0%, #dc2626 100%)',
      accent: '#ea580c',
      light: '#fff7ed',
      chip: '#fed7aa',
      chipText: '#9a3412',
    },
    rose: {
      gradient: 'linear-gradient(135deg, #e11d48 0%, #9333ea 100%)',
      accent: '#e11d48',
      light: '#fff1f2',
      chip: '#fecdd3',
      chipText: '#9f1239',
    },
  };
  const p = palettes[variant] || palettes.orange;

  const Section = ({ title, children }) => (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-4 h-4 rounded" style={{ background: p.gradient }} />
        <h2 className="text-xs font-extrabold uppercase tracking-widest text-gray-800">{title}</h2>
      </div>
      {children}
    </div>
  );

  return (
    <div className="bg-white font-sans text-[11px] leading-relaxed" style={{ minHeight: '1123px' }}>
      {/* Hero Header */}
      <div className="relative px-8 py-7 overflow-hidden text-white" style={{ background: p.gradient }}>
        {/* Decorative circles */}
        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
        <div className="absolute bottom-0 right-16 w-20 h-20 rounded-full bg-white/5" />

        <div className="relative flex items-center gap-5">
          {personalInfo.profileImage ? (
            <img
              src={personalInfo.profileImage}
              alt="Profile"
              className="w-20 h-20 rounded-2xl object-cover shrink-0 shadow-xl"
              style={{ border: '3px solid rgba(255,255,255,0.5)' }}
            />
          ) : (
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-black shrink-0 shadow-xl"
              style={{ background: 'rgba(255,255,255,0.2)', border: '3px solid rgba(255,255,255,0.4)' }}
            >
              {personalInfo.fullName?.charAt(0)?.toUpperCase() || '?'}
            </div>
          )}

          <div className="flex-1">
            <h1 className="text-2xl font-black leading-tight tracking-tight">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            {(personalInfo.jobTitle || workExperience?.[0]?.position) && (
              <p className="text-sm font-semibold opacity-95 mt-0.5">
                {personalInfo.jobTitle || workExperience[0].position}
              </p>
            )}
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[10px] opacity-85">
              {personalInfo.email && <span>✉ {personalInfo.email}</span>}
              {personalInfo.phone && <span>📱 {personalInfo.phone}</span>}
              {personalInfo.address && <span>📍 {personalInfo.address}</span>}
              {personalInfo.linkedin && <span>🔗 {personalInfo.linkedin}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="flex">
        {/* Left Column — Main */}
        <div className="flex-1 px-6 pt-5">
          {/* Summary */}
          {summary && (
            <Section title="Profile">
              <p className="text-gray-700 leading-relaxed">{summary}</p>
            </Section>
          )}

          {/* Work Experience */}
          {workExperience?.some(e => e.company || e.position) && (
            <Section title="Experience">
              <div className="space-y-4">
                {workExperience.filter(e => e.company || e.position).map((exp) => (
                  <div key={exp.id} className="relative">
                    <div className="flex justify-between items-start flex-wrap gap-1">
                      <div>
                        <span className="font-extrabold text-gray-900">{exp.position}</span>
                        {exp.company && (
                          <span className="font-semibold ml-1.5" style={{ color: p.accent }}> @ {exp.company}</span>
                        )}
                      </div>
                      <span
                        className="px-2 py-0.5 rounded-full text-[9px] font-bold whitespace-nowrap"
                        style={{ background: p.chip, color: p.chipText }}
                      >
                        {formatDate(exp.startDate)}{exp.startDate && ' – '}
                        {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </span>
                    </div>
                    {exp.description && (
                      <div className="mt-1.5 text-gray-600 whitespace-pre-line">{exp.description}</div>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Projects */}
          {projects?.some(p2 => p2.name) && (
            <Section title="Projects">
              <div className="space-y-3">
                {projects.filter(p2 => p2.name).map((proj) => (
                  <div key={proj.id} className="rounded-xl p-3" style={{ backgroundColor: p.light }}>
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-gray-900">{proj.name}</span>
                      {proj.link && <span className="text-[9px]" style={{ color: p.accent }}>{proj.link}</span>}
                    </div>
                    {proj.description && <div className="text-gray-600 mt-0.5">{proj.description}</div>}
                    {proj.technologies && (
                      <div className="mt-1 text-[9px] font-semibold" style={{ color: p.accent }}>
                        🛠 {proj.technologies}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Custom Sections */}
          {customSections?.filter(s => s.title).map((section) => (
            <Section key={section.id} title={section.title}>
              <div
                className="rounded-xl p-3 text-gray-700 whitespace-pre-line"
                style={{ backgroundColor: p.light }}
              >
                {section.content}
              </div>
            </Section>
          ))}
        </div>

        {/* Right Sidebar */}
        <div className="w-44 shrink-0 pt-5 px-4" style={{ backgroundColor: p.light }}>
          {/* Education */}
          {education?.some(e => e.institution) && (
            <div className="mb-5">
              <h3 className="text-[9px] font-extrabold uppercase tracking-widest mb-2" style={{ color: p.accent }}>
                Education
              </h3>
              <div className="space-y-3">
                {education.filter(e => e.institution).map((edu) => (
                  <div key={edu.id}>
                    <div className="font-bold text-gray-800 text-[10px]">{edu.institution}</div>
                    <div className="text-gray-600 text-[9px]">{[edu.degree, edu.field].filter(Boolean).join(' in ')}</div>
                    <div className="text-gray-500 text-[9px]">{formatDate(edu.endDate)}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {skills?.length > 0 && (
            <div className="mb-5">
              <h3 className="text-[9px] font-extrabold uppercase tracking-widest mb-2" style={{ color: p.accent }}>
                Skills
              </h3>
              <div className="flex flex-wrap gap-1">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-1.5 py-0.5 rounded-full text-[8px] font-bold"
                    style={{ background: p.chip, color: p.chipText }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications?.some(c => c.name) && (
            <div className="mb-5">
              <h3 className="text-[9px] font-extrabold uppercase tracking-widest mb-2" style={{ color: p.accent }}>
                Certifications
              </h3>
              <div className="space-y-2">
                {certifications.filter(c => c.name).map((cert) => (
                  <div key={cert.id} className="text-[9px]">
                    <div className="font-bold text-gray-800">{cert.name}</div>
                    {cert.issuer && <div className="text-gray-600">{cert.issuer}</div>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages?.some(l => l.language) && (
            <div className="mb-5">
              <h3 className="text-[9px] font-extrabold uppercase tracking-widest mb-2" style={{ color: p.accent }}>
                Languages
              </h3>
              <div className="space-y-1">
                {languages.filter(l => l.language).map((l) => (
                  <div key={l.id} className="text-[9px]">
                    <span className="font-bold text-gray-800">{l.language}</span>
                    <span className="text-gray-500 ml-1">({l.proficiency})</span>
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

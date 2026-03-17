// Professional Sidebar Template — Sidebar layout with profile photo

function formatDate(dateStr) {
  if (!dateStr) return '';
  const [year, month] = dateStr.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[parseInt(month, 10) - 1]} ${year}`;
}

export default function ProfessionalSidebar({ data, variant = 'blue', color = null }) {
  const { personalInfo, summary, workExperience, education, skills, projects, certifications, languages, customSections } = data;

  const colors = {
    blue: { sidebar: '#1e3a8a', accent: '#3b82f6', light: '#dbeafe' },
    dark: { sidebar: '#111827', accent: '#6b7280', light: '#f3f4f6' },
  };
  // color prop (from user's theme selection) overrides the variant default
  const c = color || colors[variant] || colors.blue;

  const SidebarSection = ({ title, children }) => (
    <div className="mb-5">
      <h3 className="text-[9px] font-bold uppercase tracking-widest mb-2 pb-1 border-b" style={{ borderColor: c.accent, color: c.accent }}>
        {title}
      </h3>
      {children}
    </div>
  );

  const MainSection = ({ title, children }) => (
    <div className="mb-5">
      <h2 className="text-xs font-bold uppercase tracking-widest mb-2 pb-1 border-b-2" style={{ color: c.sidebar, borderColor: c.sidebar }}>
        {title}
      </h2>
      {children}
    </div>
  );

  return (
    <div className="bg-white font-sans flex text-[11px] leading-relaxed" style={{ minHeight: '1123px' }}>
      {/* Sidebar */}
      <div className="w-52 shrink-0 p-5 text-white" style={{ backgroundColor: c.sidebar }}>
        {/* Profile Photo */}
        <div className="flex justify-center mb-4">
          {personalInfo.profileImage ? (
            <img
              src={personalInfo.profileImage}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-4 border-white/30"
            />
          ) : (
            <div className="w-24 h-24 rounded-full border-4 border-white/30 flex items-center justify-center bg-white/10 text-3xl">
              {personalInfo.fullName ? personalInfo.fullName.charAt(0).toUpperCase() : '?'}
            </div>
          )}
        </div>

        {/* Name in sidebar */}
        <h1 className="text-center text-base font-bold leading-tight mb-0.5">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {(personalInfo.jobTitle || workExperience?.[0]?.position) && (
          <p className="text-center text-[9px] opacity-80 font-medium mb-5">
            {personalInfo.jobTitle || workExperience[0].position}
          </p>
        )}

        {/* Contact */}
        <SidebarSection title="Contact">
          <div className="space-y-1.5 text-[9px] opacity-90">
            {personalInfo.email && (
              <div className="flex items-start gap-1.5">
                <span className="mt-0.5">✉</span>
                <span className="break-all">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-1.5">
                <span>📱</span>
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.address && (
              <div className="flex items-center gap-1.5">
                <span>📍</span>
                <span>{personalInfo.address}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-start gap-1.5">
                <span>🔗</span>
                <span className="break-all">{personalInfo.linkedin}</span>
              </div>
            )}
          </div>
        </SidebarSection>

        {/* Skills */}
        {skills?.length > 0 && (
          <SidebarSection title="Skills">
            <div className="flex flex-wrap gap-1">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 rounded text-[8px] font-medium"
                  style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </SidebarSection>
        )}

        {/* Languages */}
        {languages?.some(l => l.language) && (
          <SidebarSection title="Languages">
            <div className="space-y-1">
              {languages.filter(l => l.language).map((l) => (
                <div key={l.id} className="text-[9px]">
                  <div className="flex justify-between opacity-90">
                    <span>{l.language}</span>
                    <span className="opacity-70">{l.proficiency}</span>
                  </div>
                  <div className="h-1 rounded-full bg-white/20 mt-0.5">
                    <div
                      className="h-full rounded-full bg-white/70"
                      style={{ width: { Native: '100%', Fluent: '85%', Advanced: '70%', Intermediate: '50%', Basic: '30%' }[l.proficiency] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SidebarSection>
        )}

        {/* Certifications */}
        {certifications?.some(c => c.name) && (
          <SidebarSection title="Certifications">
            <div className="space-y-2 text-[9px]">
              {certifications.filter(cert => cert.name).map((cert) => (
                <div key={cert.id} className="opacity-90">
                  <div className="font-medium">{cert.name}</div>
                  {cert.issuer && <div className="opacity-70">{cert.issuer}</div>}
                  {cert.date && <div className="opacity-60">{formatDate(cert.date)}</div>}
                </div>
              ))}
            </div>
          </SidebarSection>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {/* Summary */}
        {summary && (
          <MainSection title="Professional Summary">
            <p className="text-gray-700">{summary}</p>
          </MainSection>
        )}

        {/* Work Experience */}
        {workExperience?.some(e => e.company || e.position) && (
          <MainSection title="Work Experience">
            <div className="space-y-4">
              {workExperience.filter(e => e.company || e.position).map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-gray-900">{exp.position}</div>
                      {exp.company && <div className="font-medium" style={{ color: c.accent }}>{exp.company}</div>}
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
          </MainSection>
        )}

        {/* Education */}
        {education?.some(e => e.institution) && (
          <MainSection title="Education">
            <div className="space-y-3">
              {education.filter(e => e.institution).map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-gray-900">{edu.institution}</div>
                      {(edu.degree || edu.field) && (
                        <div className="text-gray-600">{[edu.degree, edu.field].filter(Boolean).join(' in ')}</div>
                      )}
                      {edu.gpa && <div className="text-gray-500 text-[10px]">GPA: {edu.gpa}</div>}
                    </div>
                    <span className="text-gray-500 text-[10px] whitespace-nowrap ml-3">
                      {formatDate(edu.startDate)}{edu.startDate && ' – '}{formatDate(edu.endDate)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </MainSection>
        )}

        {/* Projects */}
        {projects?.some(p => p.name) && (
          <MainSection title="Projects">
            <div className="space-y-3">
              {projects.filter(p => p.name).map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-gray-900">{proj.name}</span>
                    {proj.link && <span className="text-[10px]" style={{ color: c.accent }}>{proj.link}</span>}
                  </div>
                  {proj.description && <div className="text-gray-600 mt-0.5">{proj.description}</div>}
                  {proj.technologies && (
                    <div className="text-[10px] mt-0.5" style={{ color: c.accent }}>
                      {proj.technologies}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </MainSection>
        )}

        {/* Custom Sections */}
        {customSections?.filter(s => s.title).map((section) => (
          <MainSection key={section.id} title={section.title}>
            <div className="text-gray-600 whitespace-pre-line">{section.content}</div>
          </MainSection>
        ))}
      </div>
    </div>
  );
}

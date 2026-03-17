// ATS Template — Single column, no images/graphics, maximum ATS compatibility

function formatDate(dateStr) {
  if (!dateStr) return '';
  const [year, month] = dateStr.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[parseInt(month, 10) - 1]} ${year}`;
}

export default function ATS({ data, variant = 'classic' }) {
  const { personalInfo, summary, workExperience, education, skills, projects, certifications, languages, customSections } = data;

  const accentColor = variant === 'minimal' ? '#374151' : '#1a202c';

  const SectionTitle = ({ title }) => (
    <div className="mb-2">
      <h2
        style={{ color: accentColor, borderBottomColor: accentColor }}
        className="text-sm font-bold uppercase tracking-widest pb-1 border-b-2"
      >
        {title}
      </h2>
    </div>
  );

  return (
    <div className="bg-white font-sans text-gray-900 p-8 text-[11px] leading-relaxed" style={{ minHeight: '1123px' }}>
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold tracking-tight mb-0.5" style={{ color: accentColor }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {personalInfo.jobTitle && (
          <p className="text-sm font-medium text-gray-600 mb-1">{personalInfo.jobTitle}</p>
        )}
        <div className="flex flex-wrap justify-center gap-3 text-gray-500 text-[10px]">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>| {personalInfo.phone}</span>}
          {personalInfo.address && <span>| {personalInfo.address}</span>}
          {personalInfo.linkedin && <span>| {personalInfo.linkedin}</span>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-5">
          <SectionTitle title="Professional Summary" />
          <p className="text-gray-700">{summary}</p>
        </div>
      )}

      {/* Work Experience */}
      {workExperience?.some(e => e.company || e.position) && (
        <div className="mb-5">
          <SectionTitle title="Work Experience" />
          <div className="space-y-4">
            {workExperience.filter(e => e.company || e.position).map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="font-bold text-gray-900">{exp.position}</span>
                    {exp.company && <span className="text-gray-700"> — {exp.company}</span>}
                  </div>
                  <span className="text-gray-600 text-[10px] whitespace-nowrap ml-2">
                    {formatDate(exp.startDate)}{exp.startDate && ' – '}
                    {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                {exp.description && (
                  <div className="mt-1 text-gray-700 whitespace-pre-line">{exp.description}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education?.some(e => e.institution) && (
        <div className="mb-5">
          <SectionTitle title="Education" />
          <div className="space-y-2">
            {education.filter(e => e.institution).map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="font-bold">{edu.institution}</span>
                    {(edu.degree || edu.field) && (
                      <span className="text-gray-700"> — {[edu.degree, edu.field].filter(Boolean).join(' in ')}</span>
                    )}
                  </div>
                  <span className="text-gray-600 text-[10px] whitespace-nowrap ml-2">
                    {formatDate(edu.startDate)}{edu.startDate && ' – '}{formatDate(edu.endDate)}
                  </span>
                </div>
                {edu.gpa && <div className="text-gray-600">GPA: {edu.gpa}</div>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills?.length > 0 && (
        <div className="mb-5">
          <SectionTitle title="Skills" />
          <p className="text-gray-700">{skills.join(' • ')}</p>
        </div>
      )}

      {/* Projects */}
      {projects?.some(p => p.name) && (
        <div className="mb-5">
          <SectionTitle title="Projects" />
          <div className="space-y-3">
            {projects.filter(p => p.name).map((proj) => (
              <div key={proj.id}>
                <div className="flex justify-between">
                  <span className="font-bold">{proj.name}</span>
                  {proj.link && <span className="text-gray-600 text-[10px]">{proj.link}</span>}
                </div>
                {proj.description && <div className="text-gray-700">{proj.description}</div>}
                {proj.technologies && <div className="text-gray-600 mt-0.5">Technologies: {proj.technologies}</div>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications?.some(c => c.name) && (
        <div className="mb-5">
          <SectionTitle title="Certifications" />
          <div className="space-y-1">
            {certifications.filter(c => c.name).map((cert) => (
              <div key={cert.id} className="flex justify-between">
                <span>
                  <span className="font-medium">{cert.name}</span>
                  {cert.issuer && <span className="text-gray-600"> — {cert.issuer}</span>}
                </span>
                <span className="text-gray-600 text-[10px]">{formatDate(cert.date)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {languages?.some(l => l.language) && (
        <div className="mb-5">
          <SectionTitle title="Languages" />
          <p className="text-gray-700">
            {languages.filter(l => l.language).map(l => `${l.language} (${l.proficiency})`).join(' • ')}
          </p>
        </div>
      )}

      {/* Custom Sections */}
      {customSections?.filter(s => s.title).map((section) => (
        <div key={section.id} className="mb-5">
          <SectionTitle title={section.title} />
          <div className="text-gray-700 whitespace-pre-line">{section.content}</div>
        </div>
      ))}
    </div>
  );
}

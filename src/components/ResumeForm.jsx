import { useState, useRef } from 'react';
import { useResume } from '../context/ResumeContext';
import { dummyData } from '../data/dummyData';

// ── Reusable Input ──────────────────────────────────────────────────────────
function Input({ label, value, onChange, placeholder, type = 'text', className = '' }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">{label}</label>}
      <input
        type={type}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
      />
    </div>
  );
}

function Textarea({ label, value, onChange, placeholder, rows = 3 }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">{label}</label>}
      <textarea
        rows={rows}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition resize-none"
      />
    </div>
  );
}

function SectionHeader({ title, icon }) {
  return (
    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100">
      <span className="text-base">{icon}</span>
      <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide">{title}</h3>
    </div>
  );
}

// ── Personal Info Section ────────────────────────────────────────────────────
function PersonalInfoSection() {
  const { resumeData, updatePersonalInfo } = useResume();
  const { personalInfo } = resumeData;
  const fileRef = useRef();

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => updatePersonalInfo('profileImage', reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-3">
      <SectionHeader title="Personal Information" icon="👤" />

      {/* Profile Image Upload */}
      <div className="flex items-center gap-4 mb-4">
        <div
          className="w-16 h-16 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden bg-gray-50 cursor-pointer hover:border-blue-400 transition"
          onClick={() => fileRef.current.click()}
        >
          {personalInfo.profileImage ? (
            <img src={personalInfo.profileImage} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <span className="text-2xl">📷</span>
          )}
        </div>
        <div>
          <button
            onClick={() => fileRef.current.click()}
            className="text-sm text-blue-600 font-medium hover:text-blue-700"
          >
            {personalInfo.profileImage ? 'Change Photo' : 'Upload Photo'}
          </button>
          {personalInfo.profileImage && (
            <button
              onClick={() => updatePersonalInfo('profileImage', null)}
              className="block text-xs text-red-400 mt-1 hover:text-red-500"
            >
              Remove
            </button>
          )}
          <p className="text-xs text-gray-400 mt-1">JPG, PNG up to 2MB</p>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Input label="Full Name" value={personalInfo.fullName} onChange={(v) => updatePersonalInfo('fullName', v)} placeholder="John Doe" className="col-span-2" />
        <Input label="Job Title / Position" value={personalInfo.jobTitle} onChange={(v) => updatePersonalInfo('jobTitle', v)} placeholder="e.g. Senior Software Engineer" className="col-span-2" />
        <Input label="Email" type="email" value={personalInfo.email} onChange={(v) => updatePersonalInfo('email', v)} placeholder="john@email.com" />
        <Input label="Phone" value={personalInfo.phone} onChange={(v) => updatePersonalInfo('phone', v)} placeholder="+1 (555) 000-0000" />
        <Input label="Address" value={personalInfo.address} onChange={(v) => updatePersonalInfo('address', v)} placeholder="City, State" className="col-span-2" />
        <Input label="LinkedIn" value={personalInfo.linkedin} onChange={(v) => updatePersonalInfo('linkedin', v)} placeholder="linkedin.com/in/..." className="col-span-2" />
      </div>
    </div>
  );
}

// ── Summary Section ──────────────────────────────────────────────────────────
function SummarySection() {
  const { resumeData, updateSummary } = useResume();
  return (
    <div className="space-y-2">
      <SectionHeader title="Professional Summary" icon="📝" />
      <Textarea
        value={resumeData.summary}
        onChange={updateSummary}
        placeholder="Write a compelling 2–3 sentence summary of your experience, skills, and goals..."
        rows={4}
      />
    </div>
  );
}

// ── Work Experience Section ──────────────────────────────────────────────────
function WorkExperienceSection() {
  const { resumeData, updateWorkExperience } = useResume();
  const entries = resumeData.workExperience;

  const add = () => {
    updateWorkExperience([...entries, { id: Date.now(), company: '', position: '', startDate: '', endDate: '', current: false, description: '' }]);
  };

  const remove = (id) => updateWorkExperience(entries.filter((e) => e.id !== id));

  const update = (id, field, value) => {
    updateWorkExperience(entries.map((e) => e.id === id ? { ...e, [field]: value } : e));
  };

  return (
    <div className="space-y-3">
      <SectionHeader title="Work Experience" icon="💼" />
      {entries.map((entry, idx) => (
        <div key={entry.id} className="bg-gray-50 rounded-xl p-3 space-y-2 border border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-gray-500">POSITION {idx + 1}</span>
            {entries.length > 1 && (
              <button onClick={() => remove(entry.id)} className="text-red-400 hover:text-red-600 text-xs">✕ Remove</button>
            )}
          </div>
          <Input value={entry.position} onChange={(v) => update(entry.id, 'position', v)} placeholder="Job Title" />
          <Input value={entry.company} onChange={(v) => update(entry.id, 'company', v)} placeholder="Company Name" />
          <div className="grid grid-cols-2 gap-2">
            <Input type="month" label="Start" value={entry.startDate} onChange={(v) => update(entry.id, 'startDate', v)} />
            <Input type="month" label="End" value={entry.endDate} onChange={(v) => update(entry.id, 'endDate', v)} placeholder="Present" />
          </div>
          <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
            <input type="checkbox" checked={entry.current} onChange={(e) => update(entry.id, 'current', e.target.checked)} className="rounded" />
            Currently working here
          </label>
          <Textarea value={entry.description} onChange={(v) => update(entry.id, 'description', v)} placeholder="• Describe your responsibilities and achievements..." rows={3} />
        </div>
      ))}
      <button onClick={add} className="w-full py-2 border-2 border-dashed border-blue-200 text-blue-500 text-sm rounded-xl hover:border-blue-400 hover:text-blue-600 transition">
        + Add Work Experience
      </button>
    </div>
  );
}

// ── Education Section ────────────────────────────────────────────────────────
function EducationSection() {
  const { resumeData, updateEducation } = useResume();
  const entries = resumeData.education;

  const add = () => {
    updateEducation([...entries, { id: Date.now(), institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '' }]);
  };

  const remove = (id) => updateEducation(entries.filter((e) => e.id !== id));

  const update = (id, field, value) => {
    updateEducation(entries.map((e) => e.id === id ? { ...e, [field]: value } : e));
  };

  return (
    <div className="space-y-3">
      <SectionHeader title="Education" icon="🎓" />
      {entries.map((entry, idx) => (
        <div key={entry.id} className="bg-gray-50 rounded-xl p-3 space-y-2 border border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-gray-500">EDUCATION {idx + 1}</span>
            {entries.length > 1 && (
              <button onClick={() => remove(entry.id)} className="text-red-400 hover:text-red-600 text-xs">✕ Remove</button>
            )}
          </div>
          <Input value={entry.institution} onChange={(v) => update(entry.id, 'institution', v)} placeholder="University / College Name" />
          <div className="grid grid-cols-2 gap-2">
            <Input value={entry.degree} onChange={(v) => update(entry.id, 'degree', v)} placeholder="Degree (e.g. B.S.)" />
            <Input value={entry.field} onChange={(v) => update(entry.id, 'field', v)} placeholder="Field of Study" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Input type="month" label="Start" value={entry.startDate} onChange={(v) => update(entry.id, 'startDate', v)} />
            <Input type="month" label="End" value={entry.endDate} onChange={(v) => update(entry.id, 'endDate', v)} />
            <Input label="GPA" value={entry.gpa} onChange={(v) => update(entry.id, 'gpa', v)} placeholder="3.8" />
          </div>
        </div>
      ))}
      <button onClick={add} className="w-full py-2 border-2 border-dashed border-blue-200 text-blue-500 text-sm rounded-xl hover:border-blue-400 hover:text-blue-600 transition">
        + Add Education
      </button>
    </div>
  );
}

// ── Skills Section ───────────────────────────────────────────────────────────
function SkillsSection() {
  const { resumeData, updateSkills } = useResume();
  const [input, setInput] = useState('');
  const skills = resumeData.skills;

  const addSkill = () => {
    const trimmed = input.trim();
    if (trimmed && !skills.includes(trimmed)) {
      updateSkills([...skills, trimmed]);
      setInput('');
    }
  };

  const removeSkill = (skill) => updateSkills(skills.filter((s) => s !== skill));

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="space-y-3">
      <SectionHeader title="Skills" icon="⚡" />
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a skill and press Enter..."
          className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />
        <button onClick={addSkill} className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition">Add</button>
      </div>
      {skills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-full">
              {skill}
              <button onClick={() => removeSkill(skill)} className="text-blue-400 hover:text-red-500 leading-none">×</button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Projects Section ─────────────────────────────────────────────────────────
function ProjectsSection() {
  const { resumeData, updateProjects } = useResume();
  const entries = resumeData.projects;

  const add = () => {
    updateProjects([...entries, { id: Date.now(), name: '', description: '', technologies: '', link: '' }]);
  };

  const remove = (id) => updateProjects(entries.filter((e) => e.id !== id));

  const update = (id, field, value) => {
    updateProjects(entries.map((e) => e.id === id ? { ...e, [field]: value } : e));
  };

  return (
    <div className="space-y-3">
      <SectionHeader title="Projects" icon="🚀" />
      {entries.map((entry, idx) => (
        <div key={entry.id} className="bg-gray-50 rounded-xl p-3 space-y-2 border border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-gray-500">PROJECT {idx + 1}</span>
            {entries.length > 1 && (
              <button onClick={() => remove(entry.id)} className="text-red-400 hover:text-red-600 text-xs">✕ Remove</button>
            )}
          </div>
          <Input value={entry.name} onChange={(v) => update(entry.id, 'name', v)} placeholder="Project Name" />
          <Textarea value={entry.description} onChange={(v) => update(entry.id, 'description', v)} placeholder="Describe the project and your role..." rows={2} />
          <Input value={entry.technologies} onChange={(v) => update(entry.id, 'technologies', v)} placeholder="Technologies used (e.g. React, Node.js)" />
          <Input value={entry.link} onChange={(v) => update(entry.id, 'link', v)} placeholder="GitHub / Live URL (optional)" />
        </div>
      ))}
      <button onClick={add} className="w-full py-2 border-2 border-dashed border-blue-200 text-blue-500 text-sm rounded-xl hover:border-blue-400 hover:text-blue-600 transition">
        + Add Project
      </button>
    </div>
  );
}

// ── Certifications Section ───────────────────────────────────────────────────
function CertificationsSection() {
  const { resumeData, updateCertifications } = useResume();
  const entries = resumeData.certifications;

  const add = () => {
    updateCertifications([...entries, { id: Date.now(), name: '', issuer: '', date: '', credentialId: '' }]);
  };

  const remove = (id) => updateCertifications(entries.filter((e) => e.id !== id));

  const update = (id, field, value) => {
    updateCertifications(entries.map((e) => e.id === id ? { ...e, [field]: value } : e));
  };

  return (
    <div className="space-y-3">
      <SectionHeader title="Certifications" icon="🏆" />
      {entries.map((entry, idx) => (
        <div key={entry.id} className="bg-gray-50 rounded-xl p-3 space-y-2 border border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-gray-500">CERT {idx + 1}</span>
            {entries.length > 1 && (
              <button onClick={() => remove(entry.id)} className="text-red-400 hover:text-red-600 text-xs">✕ Remove</button>
            )}
          </div>
          <Input value={entry.name} onChange={(v) => update(entry.id, 'name', v)} placeholder="Certification Name" />
          <div className="grid grid-cols-2 gap-2">
            <Input value={entry.issuer} onChange={(v) => update(entry.id, 'issuer', v)} placeholder="Issuing Organization" />
            <Input type="month" label="Date" value={entry.date} onChange={(v) => update(entry.id, 'date', v)} />
          </div>
          <Input value={entry.credentialId} onChange={(v) => update(entry.id, 'credentialId', v)} placeholder="Credential ID (optional)" />
        </div>
      ))}
      <button onClick={add} className="w-full py-2 border-2 border-dashed border-blue-200 text-blue-500 text-sm rounded-xl hover:border-blue-400 hover:text-blue-600 transition">
        + Add Certification
      </button>
    </div>
  );
}

// ── Languages Section ────────────────────────────────────────────────────────
function LanguagesSection() {
  const { resumeData, updateLanguages } = useResume();
  const entries = resumeData.languages;
  const proficiencies = ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic'];

  const add = () => {
    updateLanguages([...entries, { id: Date.now(), language: '', proficiency: 'Intermediate' }]);
  };

  const remove = (id) => updateLanguages(entries.filter((e) => e.id !== id));

  const update = (id, field, value) => {
    updateLanguages(entries.map((e) => e.id === id ? { ...e, [field]: value } : e));
  };

  return (
    <div className="space-y-3">
      <SectionHeader title="Languages (Optional)" icon="🌐" />
      {entries.map((entry) => (
        <div key={entry.id} className="flex gap-2 items-center">
          <Input value={entry.language} onChange={(v) => update(entry.id, 'language', v)} placeholder="Language" className="flex-1" />
          <select
            value={entry.proficiency}
            onChange={(e) => update(entry.id, 'proficiency', e.target.value)}
            className="border border-gray-200 rounded-lg px-2 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            {proficiencies.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          {entries.length > 1 && (
            <button onClick={() => remove(entry.id)} className="text-red-400 hover:text-red-600 text-sm">✕</button>
          )}
        </div>
      ))}
      <button onClick={add} className="w-full py-2 border-2 border-dashed border-blue-200 text-blue-500 text-sm rounded-xl hover:border-blue-400 hover:text-blue-600 transition">
        + Add Language
      </button>
    </div>
  );
}

// ── Custom Sections ──────────────────────────────────────────────────────────
function CustomSectionsSection() {
  const { resumeData, updateCustomSections } = useResume();
  const entries = resumeData.customSections || [];

  const add = () => {
    updateCustomSections([...entries, { id: Date.now(), title: '', content: '' }]);
  };

  const remove = (id) => updateCustomSections(entries.filter((e) => e.id !== id));

  const update = (id, field, value) => {
    updateCustomSections(entries.map((e) => e.id === id ? { ...e, [field]: value } : e));
  };

  return (
    <div className="space-y-3">
      <SectionHeader title="Custom Sections" icon="+" />
      <p className="text-xs text-gray-400 -mt-1">
        Add any extra section — Volunteer Work, Publications, Awards, Hobbies, etc.
      </p>

      {entries.length === 0 && (
        <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
          <p className="text-3xl mb-2">+</p>
          <p className="text-sm text-gray-400">No custom sections yet</p>
          <p className="text-xs text-gray-300 mt-1">Click below to add one</p>
        </div>
      )}

      {entries.map((entry, idx) => (
        <div key={entry.id} className="bg-gray-50 rounded-xl p-3 space-y-2 border border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-gray-500">SECTION {idx + 1}</span>
            <button onClick={() => remove(entry.id)} className="text-red-400 hover:text-red-600 text-xs">
              Remove
            </button>
          </div>
          <Input
            label="Section Title"
            value={entry.title}
            onChange={(v) => update(entry.id, 'title', v)}
            placeholder="e.g. Volunteer Work, Awards, Publications"
          />
          <Textarea
            label="Content"
            value={entry.content}
            onChange={(v) => update(entry.id, 'content', v)}
            placeholder="Describe this section... (use bullet points with •)"
            rows={4}
          />
        </div>
      ))}

      <button
        onClick={add}
        className="w-full py-2.5 border-2 border-dashed border-indigo-200 text-indigo-500 text-sm rounded-xl hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition font-medium"
      >
        + Add New Section
      </button>
    </div>
  );
}

// ── Main ResumeForm ──────────────────────────────────────────────────────────
export default function ResumeForm() {
  const { resetAll, resumeData } = useResume();
  const [activeSection, setActiveSection] = useState('personal');

  const sections = [
    { id: 'personal',    label: 'Personal Info',    icon: '👤' },
    { id: 'summary',     label: 'Summary',          icon: '📝' },
    { id: 'experience',  label: 'Experience',       icon: '💼' },
    { id: 'education',   label: 'Education',        icon: '🎓' },
    { id: 'skills',      label: 'Skills',           icon: '\u26a1' },
    { id: 'projects',    label: 'Projects',         icon: '🚀' },
    { id: 'certs',       label: 'Certifications',   icon: '🏆' },
    { id: 'languages',   label: 'Languages',        icon: '🌐' },
    { id: 'custom',      label: 'Add Section',      icon: '+',  isAdd: true },
  ];

  const customSections = resumeData.customSections || [];

  // Show a filled dot if the section has data
  const hasDot = {
    personal:   !!(resumeData.personalInfo.fullName || resumeData.personalInfo.email),
    summary:    !!resumeData.summary,
    experience: resumeData.workExperience.some(e => e.company || e.position),
    education:  resumeData.education.some(e => e.institution),
    skills:     resumeData.skills.length > 0,
    projects:   resumeData.projects.some(p => p.name),
    certs:      resumeData.certifications.some(c => c.name),
    languages:  resumeData.languages.some(l => l.language),
    custom:     customSections.some(s => s.title),
  };

  const loadDummy = () => {
    localStorage.setItem('resumeData', JSON.stringify(dummyData));
    window.location.reload();
  };

  return (
    <div className="flex h-full overflow-hidden">

      {/* ── Left Side Navigation ── */}
      <div className="w-44 shrink-0 bg-gray-50 border-r border-gray-200 flex flex-col overflow-y-auto">
        {/* Brand */}
        <div className="px-4 pt-4 pb-3 border-b border-gray-200">
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Sections</p>
        </div>

        <nav className="flex-1 py-2">
          {sections.map((s) => {
            const active = activeSection === s.id;

            // "Add Section" item gets special styling
            if (s.isAdd) {
              return (
                <div key={s.id} className="px-3 pt-2 pb-1">
                  <div className="border-t border-gray-200 mb-2" />
                  <button
                    onClick={() => setActiveSection(s.id)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-all duration-150 ${
                      active
                        ? 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200'
                        : 'text-indigo-500 border border-dashed border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-md bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold shrink-0">
                      +
                    </span>
                    <span className="text-xs font-semibold flex-1">{s.label}</span>
                    {hasDot.custom && (
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                    )}
                  </button>
                </div>
              );
            }

            return (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-all duration-150 relative group ${
                  active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1 bottom-1 w-0.5 bg-blue-500 rounded-r-full" />
                )}
                <span className="text-base leading-none">{s.icon}</span>
                <span className={`text-xs font-semibold leading-tight flex-1 ${active ? 'text-blue-700' : ''}`}>
                  {s.label}
                </span>
                {hasDot[s.id] && (
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${active ? 'bg-blue-400' : 'bg-green-400'}`} />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div className="border-t border-gray-200 p-3 space-y-2">
          <button
            onClick={loadDummy}
            className="w-full py-2 text-[11px] text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-100 transition font-medium"
          >
            📋 Sample Data
          </button>
          <button
            onClick={() => { if (confirm('Reset all data?')) resetAll(); }}
            className="w-full py-2 text-[11px] text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition font-medium"
          >
            🗑 Clear All
          </button>
        </div>
      </div>

      {/* ── Right Form Content ── */}
      <div className="flex-1 overflow-y-auto p-5 bg-white">
        {/* Section heading */}
        <div className="flex items-center gap-2 mb-5 pb-3 border-b border-gray-100">
          <span className="text-xl">{sections.find(s => s.id === activeSection)?.icon}</span>
          <h2 className="text-base font-bold text-gray-800">
            {sections.find(s => s.id === activeSection)?.label}
          </h2>
        </div>

        {activeSection === 'personal'   && <PersonalInfoSection />}
        {activeSection === 'summary'    && <SummarySection />}
        {activeSection === 'experience' && <WorkExperienceSection />}
        {activeSection === 'education'  && <EducationSection />}
        {activeSection === 'skills'     && <SkillsSection />}
        {activeSection === 'projects'   && <ProjectsSection />}
        {activeSection === 'certs'      && <CertificationsSection />}
        {activeSection === 'languages'  && <LanguagesSection />}
        {activeSection === 'custom'     && <CustomSectionsSection />}
      </div>
    </div>
  );
}

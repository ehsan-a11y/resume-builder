import { createContext, useContext, useState, useEffect } from 'react';

const defaultResumeData = {
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    profileImage: null,
  },
  summary: '',
  workExperience: [
    { id: 1, company: '', position: '', startDate: '', endDate: '', current: false, description: '' }
  ],
  education: [
    { id: 1, institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '' }
  ],
  skills: [],
  projects: [
    { id: 1, name: '', description: '', technologies: '', link: '' }
  ],
  certifications: [
    { id: 1, name: '', issuer: '', date: '', credentialId: '' }
  ],
  languages: [
    { id: 1, language: '', proficiency: 'Intermediate' }
  ],
  customSections: [],
};

const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const [step, setStep] = useState(1); // 1: Theme, 2: Template, 3: Builder
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [templateColor, setTemplateColor] = useState(null); // {sidebar, accent, light}
  const [resumeData, setResumeData] = useState(() => {
    try {
      const saved = localStorage.getItem('resumeData');
      return saved ? JSON.parse(saved) : defaultResumeData;
    } catch {
      return defaultResumeData;
    }
  });

  // Auto-save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('resumeData', JSON.stringify(resumeData));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [resumeData]);

  // Restore step/theme/template from localStorage
  useEffect(() => {
    try {
      const savedMeta = localStorage.getItem('resumeMeta');
      if (savedMeta) {
        const { step: s, theme, template, color } = JSON.parse(savedMeta);
        if (s) setStep(s);
        if (theme) setSelectedTheme(theme);
        if (template) setSelectedTemplate(template);
        if (color) setTemplateColor(color);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('resumeMeta', JSON.stringify({
        step,
        theme: selectedTheme,
        template: selectedTemplate,
        color: templateColor,
      }));
    } catch {
      // ignore
    }
  }, [step, selectedTheme, selectedTemplate, templateColor]);

  const updatePersonalInfo = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const updateSummary = (value) => {
    setResumeData(prev => ({ ...prev, summary: value }));
  };

  const updateWorkExperience = (entries) => {
    setResumeData(prev => ({ ...prev, workExperience: entries }));
  };

  const updateEducation = (entries) => {
    setResumeData(prev => ({ ...prev, education: entries }));
  };

  const updateSkills = (skills) => {
    setResumeData(prev => ({ ...prev, skills }));
  };

  const updateProjects = (entries) => {
    setResumeData(prev => ({ ...prev, projects: entries }));
  };

  const updateCertifications = (entries) => {
    setResumeData(prev => ({ ...prev, certifications: entries }));
  };

  const updateLanguages = (entries) => {
    setResumeData(prev => ({ ...prev, languages: entries }));
  };

  const updateCustomSections = (entries) => {
    setResumeData(prev => ({ ...prev, customSections: entries }));
  };

  const resetAll = () => {
    setResumeData(defaultResumeData);
    setSelectedTheme(null);
    setSelectedTemplate(null);
    setTemplateColor(null);
    setStep(1);
    localStorage.removeItem('resumeData');
    localStorage.removeItem('resumeMeta');
  };

  return (
    <ResumeContext.Provider value={{
      step, setStep,
      selectedTheme, setSelectedTheme,
      selectedTemplate, setSelectedTemplate,
      templateColor, setTemplateColor,
      resumeData,
      updatePersonalInfo,
      updateSummary,
      updateWorkExperience,
      updateEducation,
      updateSkills,
      updateProjects,
      updateCertifications,
      updateLanguages,
      updateCustomSections,
      resetAll,
    }}>
      {children}
    </ResumeContext.Provider>
  );
}

export const useResume = () => {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be used within ResumeProvider');
  return ctx;
};

// Color themes available for the Professional template
export const professionalColorThemes = [
  { id: 'navy',     name: 'Navy Blue',     sidebar: '#1e3a8a', accent: '#3b82f6', light: '#dbeafe' },
  { id: 'charcoal', name: 'Charcoal',      sidebar: '#111827', accent: '#9ca3af', light: '#f3f4f6' },
  { id: 'forest',   name: 'Forest Green',  sidebar: '#14532d', accent: '#16a34a', light: '#dcfce7' },
  { id: 'teal',     name: 'Deep Teal',     sidebar: '#134e4a', accent: '#0d9488', light: '#ccfbf1' },
  { id: 'burgundy', name: 'Burgundy',      sidebar: '#7f1d1d', accent: '#dc2626', light: '#fee2e2' },
  { id: 'purple',   name: 'Royal Purple',  sidebar: '#4c1d95', accent: '#7c3aed', light: '#ede9fe' },
  { id: 'slate',    name: 'Slate',         sidebar: '#1e293b', accent: '#64748b', light: '#f1f5f9' },
  { id: 'midnight', name: 'Midnight',      sidebar: '#0f172a', accent: '#38bdf8', light: '#e0f2fe' },
];

export const templatesByTheme = {
  ats: [
    {
      id: 'ats-classic',
      name: 'ATS Classic',
      component: 'ATS',
      variant: 'classic',
      description: 'Single column, no graphics, maximum ATS compatibility',
      accent: '#1a202c',
      preview: {
        bg: '#ffffff',
        header: '#1a202c',
        accent: '#4a5568',
      },
    },
    {
      id: 'ats-minimal',
      name: 'ATS Minimal',
      component: 'ATS',
      variant: 'minimal',
      description: 'Ultra-clean layout with clear section dividers',
      accent: '#2d3748',
      preview: {
        bg: '#ffffff',
        header: '#2d3748',
        accent: '#718096',
      },
    },
  ],
  professional: [
    {
      id: 'prof-sidebar',
      name: 'Corporate Sidebar',
      component: 'ProfessionalSidebar',
      variant: 'blue',
      description: 'Navy sidebar with profile photo slot',
      accent: '#1e40af',
      preview: {
        bg: '#ffffff',
        header: '#1e3a8a',
        accent: '#3b82f6',
      },
    },
    {
      id: 'prof-executive',
      name: 'Executive',
      component: 'ProfessionalSidebar',
      variant: 'dark',
      description: 'Dark sidebar, bold typography for senior roles',
      accent: '#1f2937',
      preview: {
        bg: '#ffffff',
        header: '#111827',
        accent: '#6b7280',
      },
    },
  ],
  modern: [
    {
      id: 'modern-clean',
      name: 'Modern Clean',
      component: 'Modern',
      variant: 'purple',
      description: 'Two-column with purple accents and clean lines',
      accent: '#7c3aed',
      preview: {
        bg: '#faf5ff',
        header: '#7c3aed',
        accent: '#a78bfa',
      },
    },
    {
      id: 'modern-teal',
      name: 'Modern Teal',
      component: 'Modern',
      variant: 'teal',
      description: 'Fresh teal palette with modern typography',
      accent: '#0d9488',
      preview: {
        bg: '#f0fdfa',
        header: '#0d9488',
        accent: '#14b8a6',
      },
    },
  ],
  creative: [
    {
      id: 'creative-bold',
      name: 'Creative Bold',
      component: 'Creative',
      variant: 'orange',
      description: 'Vibrant orange accents with dynamic layout',
      accent: '#ea580c',
      preview: {
        bg: '#fff7ed',
        header: '#ea580c',
        accent: '#fb923c',
      },
    },
    {
      id: 'creative-rose',
      name: 'Creative Rose',
      component: 'Creative',
      variant: 'rose',
      description: 'Rose gradient header with stylish sections',
      accent: '#e11d48',
      preview: {
        bg: '#fff1f2',
        header: '#e11d48',
        accent: '#fb7185',
      },
    },
  ],
};

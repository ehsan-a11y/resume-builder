export const dummyData = {
  personalInfo: {
    fullName: 'Alex Johnson',
    jobTitle: 'Senior Frontend Engineer',
    email: 'alex.johnson@email.com',
    phone: '+1 (555) 234-5678',
    address: 'San Francisco, CA 94105',
    linkedin: 'linkedin.com/in/alexjohnson',
    profileImage: null,
  },
  summary:
    'Results-driven Software Engineer with 5+ years of experience building scalable web applications. Proficient in React, Node.js, and cloud technologies. Passionate about delivering high-quality code and collaborating with cross-functional teams to drive product innovation.',
  workExperience: [
    {
      id: 1,
      company: 'TechCorp Inc.',
      position: 'Senior Frontend Engineer',
      startDate: '2022-01',
      endDate: '',
      current: true,
      description:
        '• Led frontend development for a SaaS platform serving 50,000+ users\n• Reduced page load time by 40% through code splitting and lazy loading\n• Mentored 3 junior developers and conducted code reviews',
    },
    {
      id: 2,
      company: 'StartupXYZ',
      position: 'Full Stack Developer',
      startDate: '2019-06',
      endDate: '2021-12',
      current: false,
      description:
        '• Built REST APIs with Node.js and Express serving mobile and web clients\n• Implemented CI/CD pipelines reducing deployment time by 60%\n• Collaborated with design team to deliver pixel-perfect UIs',
    },
  ],
  education: [
    {
      id: 1,
      institution: 'University of California, Berkeley',
      degree: "Bachelor's",
      field: 'Computer Science',
      startDate: '2015-09',
      endDate: '2019-05',
      gpa: '3.8',
    },
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker', 'PostgreSQL', 'GraphQL', 'Git', 'Agile'],
  projects: [
    {
      id: 1,
      name: 'OpenTask – Task Management App',
      description: 'A full-stack task management tool with real-time collaboration features',
      technologies: 'React, Node.js, Socket.io, MongoDB',
      link: 'github.com/alex/opentask',
    },
  ],
  certifications: [
    {
      id: 1,
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023-04',
      credentialId: 'AWS-SA-12345',
    },
  ],
  languages: [
    { id: 1, language: 'English', proficiency: 'Native' },
    { id: 2, language: 'Spanish', proficiency: 'Intermediate' },
  ],
  customSections: [
    { id: 1, title: 'Volunteer Work', content: '• Mentor at Code For Good – taught web development to underprivileged youth (2022–Present)' },
  ],
};

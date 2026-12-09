export interface SkillGroup {
  id: 'sap' | 'frontend' | 'tools';
  title: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  focus: string;
  duration: string;
  highlights: string[];
  technologies: string[];
}

export const FORMSPREE_FORM_ID = 'xeewvgdk';

export const PROFILE = {
  name: 'Sandeep A N',
  title: 'Senior SAP Technical Consultant & Fiori Developer',
  heroHeading: "HI, I'M SANDEEP A N",
  heroSubtitle: 'Senior SAP Technical Consultant & Fiori Developer',
  heroDescription:
    '6+ years delivering Freestyle SAPUI5 & Fiori applications, OData Gateway services, and SAP CAP cloud solutions.',
  location: 'Bengaluru, Karnataka, India',
  email: 'sandeep.bnvh@gmail.com',
  phone: '+91-7676359446',
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Sandeep_A_N_Resume.pdf',
  certification: {
    name: 'SAP Certified Development Associate – SAP Fiori Application Developer',
    date: 'Mar 2023 – Mar 2028',
  },
  coreStack: ['SAPUI5', 'SAP Fiori', 'S/4HANA', 'OData / Gateway', 'SAP BTP / CAP', 'JavaScript'],
  socials: {
    linkedin: 'https://linkedin.com/in/sandeepbnvh',
    github: 'https://github.com/sandeepbnvh',
    instagram: 'https://instagram.com/sandeep.a.n',
    email: 'mailto:sandeep.bnvh@gmail.com',
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'sap',
    title: 'SAP Ecosystem',
    items: [
      'SAPUI5 (Freestyle, MVC, sap.m)',
      'SAP Fiori Elements & Adaptation Projects',
      'Fiori Launchpad & Roles/Authorizations',
      'SAP S/4HANA & ECC',
      'SAP Gateway & OData Services (CRUD)',
      'SAP BTP & Cloud Foundry',
      'SAP CAP (CDS & Node.js)',
      'ABAP RAP & SAP Conversational AI',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & Web',
    items: [
      'JavaScript (ES6+) & jQuery',
      'XML Views & Fragments',
      'HTML5 & CSS3',
      'Smart Controls & Responsive UI',
      'jsPDF Server-Side Generation',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Delivery',
    items: [
      'SAP Business Application Studio (BAS)',
      'SAP Web IDE & VS Code',
      'Eclipse ADT',
      'Git & GitHub',
      'JIRA, Scrum & Technical Design Docs',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'sap-btp',
    role: 'Senior SAP Fiori & BTP Consultant',
    focus: 'Enterprise Cloud & Fiori Extensions',
    duration: 'Aug 2025 – Present',
    highlights: [
      'Developing and enhancing SAP Fiori applications using SAP Business Application Studio and SAP BTP / CAP.',
      'Delivering custom SAPUI5 solutions, CDS-backed scanning workflows, and Fiori Adaptation controller extensions.',
    ],
    technologies: ['SAP Fiori', 'SAP BTP', 'SAP CAP', 'SAPUI5', 'BAS', 'CDS Views'],
  },
  {
    id: 's4hana-tech',
    role: 'SAP Technical Consultant',
    focus: 'S/4HANA Transformation & Launchpad',
    duration: 'Mar 2022 – Aug 2025',
    highlights: [
      'Supported multi-phase SAP ECC to S/4HANA transformation, Fiori Launchpad configuration, and global user enablement.',
      'Built Freestyle SAPUI5 apps, managed Gateway OData CRUD services, and created an SAP CAP POC with jsPDF.',
    ],
    technologies: ['S/4HANA', 'SAPUI5', 'Fiori Launchpad', 'OData', 'BAS', 'SAP CAP'],
  },
  {
    id: 'ui5-dev',
    role: 'SAP UI5 / Fiori Developer',
    focus: 'Custom SAPUI5 & OData Delivery',
    duration: 'Jan 2020 – Mar 2022',
    highlights: [
      'Built end-to-end Freestyle SAPUI5 inventory applications with responsive XML views across desktop and mobile.',
      'Optimized SAP Frontend Server OData services and resolved UI5 performance bottlenecks.',
    ],
    technologies: ['SAPUI5', 'SAP Fiori', 'XML Views', 'SAP Gateway', 'OData', 'Web IDE'],
  },
];

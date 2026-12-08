export interface SkillGroup {
  id: 'sap' | 'frontend' | 'tools';
  title: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  client: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  date: string;
  location: string;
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
    id: 'pwc',
    role: 'Senior Associate',
    company: 'PwC India',
    duration: 'Aug 2025 – Present',
    location: 'Bengaluru',
    client: 'Page Industries (Jockey)',
    highlights: [
      'Developed and enhanced SAP Fiori applications to streamline business processes using SAP Business Application Studio.',
      'Leveraged SAP BTP and Cloud Application Programming Model (CAP) to build and integrate scalable cloud-native apps with backend services.',
      'Delivered custom UI5 solutions (Four Point Inspection, BBIP QR Scanning with 50% lower API latency via CDS views) and Fiori Adaptation controller extensions.',
    ],
    technologies: ['SAP Fiori', 'SAP BTP', 'SAP CAP', 'SAPUI5', 'BAS', 'CDS Views'],
  },
  {
    id: 'infosys',
    role: 'SAP Technical Consultant',
    company: 'Infosys',
    duration: 'Mar 2022 – Aug 2025',
    location: 'Bengaluru',
    client: 'Hitachi Energy Ltd',
    highlights: [
      'Supported multi-phase SAP ECC to S/4HANA transformation and delivered user training for seamless SAP adoption.',
      'Built & enhanced Freestyle SAPUI5 apps, Fiori Launchpad tiles/catalogs, and Gateway OData CRUD services.',
      'Developed an SAP CAP POC (CDS, Node.js, UI5 integration) including server-side PDF generation via jsPDF.',
    ],
    technologies: ['S/4HANA', 'SAPUI5', 'Fiori Launchpad', 'OData', 'BAS', 'SAP CAP'],
  },
  {
    id: 'tcs',
    role: 'SAP Technical Consultant',
    company: 'Tata Consultancy Services',
    duration: 'Jan 2020 – Mar 2022',
    location: 'Bengaluru',
    client: 'GlaxoSmithKline (GSK)',
    highlights: [
      'Built an end-to-end Freestyle SAPUI5 application for Physical Inventory Count Management.',
      'Optimized SAP Frontend Server OData services and resolved UI5 performance bottlenecks.',
      'Implemented consistent backend CRUD workflows across desktop and mobile devices.',
    ],
    technologies: ['SAPUI5', 'SAP Fiori', 'XML Views', 'SAP Gateway', 'OData', 'Web IDE'],
  },
  {
    id: 'cquad',
    role: 'Machine Learning Intern',
    company: 'C-Quad Computers',
    duration: '2019',
    location: 'Belagavi',
    client: 'Internal Project',
    highlights: [
      'Explored ML libraries, data pipelines, and implemented foundational classification/prediction algorithms.',
    ],
    technologies: ['Machine Learning', 'Data Pipelines'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.E., Computer Science',
    institution: 'KLS Gogte Institute of Technology',
    date: '2015 – 2019',
    location: 'Belagavi, Karnataka',
  },
  {
    degree: 'Pre-University (12th), Science',
    institution: 'Alvas College',
    date: '2013 – 2015',
    location: 'Moodbidri, Karnataka',
  },
  {
    degree: 'Secondary School (10th)',
    institution: 'Vishwa Chetana School',
    date: '2012 – 2013',
    location: 'Davanagere, Karnataka',
  },
];

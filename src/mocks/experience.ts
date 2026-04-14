export interface WorkItem {
  company: string;
  role?: string;
  period?: string;
  description: string;
  tech?: string[];
  link?: string;
  icon?: string;
}

export const experienceData: WorkItem[] = [
  {
    company: 'Krungthai Bank (KTB)',
    role: 'Investment Portfolio Webview',
    description:
      'Architected a high-performance Investment Portfolio Webview from scratch; established a Storybook-driven design system and reusable component library for pixel-perfect UI.',
    tech: ['Storybook', 'TypeScript', 'React'],
    link: 'https://www.ktb.co.th',
  },
  {
    company: 'MTP (Gold Trading)',
    role: 'Gold trading back-office',
    description:
      'Developed a gold trading back-office featuring real-time analytics dashboards and complex modules for transaction history, pawn management, and automated price settings.',
    tech: ['React', 'TypeScript'],
  },
  {
    company: 'Bless Asset Group (BAG)',
    role: 'Real Estate ERP',
    description:
      'Built a Next.js-based Real Estate ERP covering full contract lifecycles, featuring multi-step form validation, internal approval workflows, and RBAC security.',
    tech: ['Next.js', 'TypeScript'],
  },
  {
    company: 'Krungthai Bank (KTB)',
    role: 'Internal Banking System',
    description:
      'Spearheaded the migration of the Internal Banking System from Angular to Next.js, improving system performance and implementing notification workflows for fund management.',
    tech: ['Next.js', 'Angular', 'TypeScript'],
    link: 'https://www.ktb.co.th',
  },
  {
    company: 'Nocnoc',
    role: 'E-commerce',
    description:
      'Optimized the e-commerce shopping experience using ReactJS, focusing on product browsing, seamless cart flows, and performance enhancement for end-users.',
    tech: ['React', 'JavaScript'],
    link: 'https://nocnoc.com',
  },
  {
    company: 'Orange Cap Innovative',
    role: 'Greenpark',
    description:
      'Developed "Greenpark," a scalable SaaS-ready rehabilitation platform with high-quality code structure and performance optimization using Next.js.',
    tech: ['Next.js', 'TypeScript'],
  },
  {
    company: 'Neversitup',
    role: 'Corporate website',
    description:
      'Implemented a high-performance, responsive corporate website with a strong focus on SEO-friendly architecture and cross-device support using Next.js.',
    tech: ['Next.js', 'React'],
    link: 'https://neversitup.com',
  },
  {
    company: 'TSFC Securities',
    role: 'Back-office portal',
    description:
      'Engineered a secure back-office portal for securities funding, centralizing permission management and automated reporting dashboards using Next.js.',
    tech: ['Next.js', 'TypeScript'],
  },
  {
    company: 'Krungthai Bank (KTB)',
    role: 'Next & Paotang Loan Webviews',
    description:
      'Developed secure Loan Application Webviews for mobile banking environments using Angular, ensuring a seamless interface for managing loan-related activities.',
    tech: ['Angular', 'TypeScript'],
    link: 'https://www.ktb.co.th',
  },
  {
    company: 'AomPlearn',
    role: 'Financial literacy landing',
    description:
      'Delivered a financial literacy landing page as a Solo Developer, achieving high performance and SEO optimization using Next.js.',
    tech: ['Next.js', 'TypeScript'],
    link: 'https://www.ออมเพลิน.com',
  },
  {
    company: 'King Power',
    role: 'Online storefront',
    description:
      'Enhanced the online storefront experience for a leading duty-free retailer, focusing on layout customization and responsive web implementation using Next.js.',
    tech: ['Next.js', 'React'],
    link: 'https://www.kingpower.com',
  },
  {
    company: 'Toyota',
    role: 'Technical service back-office',
    description:
      'Developed a technical service back-office using React, featuring dynamic data visualization, interactive charts, and complex reporting tables for service metrics.',
    tech: ['React', 'JavaScript'],
  },
  {
    company: 'NUVO',
    role: 'Angular component library',
    description:
      "Created NUVO's reusable Angular component library for npm — powering a smart CSV/Excel data import tool.",
    tech: ['Angular', 'TypeScript'],
    link: 'https://getnuvo.com',
  },
  {
    company: 'Fanz',
    role: 'CRM & payments',
    description:
      'Built a React-based CRM and payment system with third-party integrations and real-time SSE updates.',
    tech: ['React', 'TypeScript', 'SSE'],
    link: 'https://www.fanz.io',
  },
  {
    company: 'Salesforce',
    role: 'Apex & Lightning',
    description:
      'Delivered Salesforce (Apex / Lightning) solutions for Muang Thai Insurance, ThaiLife Insurance, TMB Bank, and Manulife.',
    tech: ['Salesforce', 'Apex', 'Lightning Web Components'],
  },
  {
    company: 'Suan Dok Hospital',
    role: 'Patient treatment follow-up',
    description: "Built Suan Dok Hospital's patient treatment follow-up system using Vue.js.",
    tech: ['Vue.js', 'JavaScript'],
  },
];

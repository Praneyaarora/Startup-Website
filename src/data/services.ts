/**
 * Service catalogue. `contactValue` must match an option in CONTACT_SERVICES so that
 * "Discuss project" pre-selects the right service on /contact.
 * Tools are capabilities we work with — not a guaranteed stack for every project.
 */
export type Service = {
  id: string;
  index: string;
  title: string;
  short: string;
  description: string;
  offerings: string[];
  deliverables: string[];
  tools: string[];
  contactValue: string;
};

export const SERVICES: Service[] = [
  {
    id: 'data-analytics',
    index: '01',
    title: 'Data Analytics & Data Science',
    short: 'Data Analytics',
    description: 'Turn raw business data into meaningful insights that support better decisions.',
    offerings: [
      'Data Cleaning and Preprocessing',
      'Exploratory Data Analysis',
      'Statistical Analysis',
      'Data Visualization',
      'Business Reporting',
      'Data Pipeline Development',
      'Data Interpretation',
      'Predictive Analytics',
    ],
    deliverables: [
      'Business performance reports',
      'Customer behaviour analysis',
      'Sales trend analysis',
      'Operational analytics',
      'Custom analytical reports',
    ],
    tools: ['Python', 'Pandas', 'NumPy', 'SQL', 'Excel', 'Jupyter', 'Matplotlib', 'Seaborn', 'Plotly'],
    contactValue: 'Data Analytics',
  },
  {
    id: 'business-intelligence',
    index: '02',
    title: 'Business Intelligence & Dashboards',
    short: 'Business Intelligence',
    description: 'Bring your important business information together in interactive dashboards.',
    offerings: [
      'Executive Dashboards',
      'Sales Dashboards',
      'Revenue Monitoring',
      'Financial Reporting',
      'Inventory Analytics',
      'KPI Tracking',
      'Real-Time Dashboard Integrations',
      'Automated Reporting',
    ],
    deliverables: [
      'Cafe sales dashboard',
      'Retail performance dashboard',
      'Financial reporting dashboard',
      'Multi-branch management dashboard',
      'Inventory monitoring dashboard',
    ],
    tools: ['Power BI', 'Tableau', 'Looker Studio', 'Excel', 'SQL', 'Python', 'PostgreSQL'],
    contactValue: 'Business Intelligence',
  },
  {
    id: 'machine-learning',
    index: '03',
    title: 'Machine Learning & Predictive AI',
    short: 'Machine Learning',
    description: 'Develop intelligent models that discover patterns and help anticipate future outcomes.',
    offerings: [
      'Regression Models',
      'Classification Models',
      'Forecasting',
      'Recommendation Systems',
      'Customer Segmentation',
      'Churn Prediction',
      'Anomaly Detection',
      'Custom ML Pipelines',
      'Model Evaluation and Deployment',
    ],
    deliverables: [
      'Sales forecasting',
      'Customer churn prediction',
      'Demand forecasting',
      'Business risk prediction',
      'Recommendation engines',
    ],
    tools: ['Python', 'Scikit-learn', 'XGBoost', 'LightGBM', 'Pandas', 'NumPy', 'MLflow'],
    contactValue: 'Machine Learning',
  },
  {
    id: 'computer-vision',
    index: '04',
    title: 'Computer Vision & Deep Learning',
    short: 'Computer Vision',
    description: 'Build systems that interpret images and visual information using intelligent models.',
    offerings: [
      'CNN Architecture Development',
      'Image Classification',
      'Object Detection',
      'Image Segmentation',
      'Visual Inspection',
      'Image Recognition',
      'Model Fine-Tuning',
      'Computer Vision Deployment',
    ],
    deliverables: [
      'Product defect detection',
      'Image classification systems',
      'Visual quality inspection',
      'Object recognition',
      'Custom image-analysis applications',
    ],
    tools: ['PyTorch', 'TensorFlow', 'Keras', 'OpenCV', 'Ultralytics YOLO', 'Hugging Face'],
    contactValue: 'Computer Vision',
  },
  {
    id: 'website-development',
    index: '05',
    title: 'Website Design & Development',
    short: 'Websites',
    description: 'Create a professional digital presence that represents your business and connects with customers.',
    offerings: [
      'Business Websites',
      'Landing Pages',
      'Portfolio Websites',
      'Restaurant Websites',
      'Corporate Websites',
      'E-commerce Websites',
      'Responsive Web Design',
      'SEO-Friendly Architecture',
    ],
    deliverables: [
      'Cafe website',
      'Professional services website',
      'Business landing page',
      'Corporate website',
      'Online product catalogue',
    ],
    tools: ['React', 'Next.js', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
    contactValue: 'Website Development',
  },
  {
    id: 'web-applications',
    index: '06',
    title: 'Dynamic Websites & Web Applications',
    short: 'Web Applications',
    description: 'Go beyond static websites with custom digital platforms built around your operations.',
    offerings: [
      'Admin Dashboards',
      'Customer Portals',
      'Booking Platforms',
      'Management Systems',
      'CRM Solutions',
      'Authentication',
      'Database Integration',
      'API Development',
      'Payment Integration',
      'Custom Business Applications',
    ],
    deliverables: [
      'Appointment management system',
      'Restaurant reservation platform',
      'Inventory management application',
      'Customer management portal',
      'Business operations platform',
    ],
    tools: ['React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Supabase'],
    contactValue: 'Web Applications',
  },
  {
    id: 'ai-automation',
    index: '07',
    title: 'AI Integration & Business Automation',
    short: 'AI & Automation',
    description: 'Reduce repetitive work and connect your business processes with intelligent automation.',
    offerings: [
      'Workflow Automation',
      'AI Chatbots',
      'Document Processing',
      'API Integrations',
      'AI-Powered Search',
      'Business Process Automation',
      'LLM Integrations',
      'Intelligent Assistants',
      'Data Extraction Pipelines',
    ],
    deliverables: [
      'Automated reporting',
      'Document-processing assistant',
      'Customer support chatbot',
      'Business workflow automation',
      'Intelligent internal knowledge assistant',
    ],
    tools: ['Python', 'FastAPI', 'LangChain', 'LangGraph', 'LLM APIs', 'n8n', 'REST APIs'],
    contactValue: 'AI and Automation',
  },
  {
    id: 'custom-software',
    index: '08',
    title: 'Custom Software & Technology Solutions',
    short: 'Custom Software',
    description:
      "Have a business problem that doesn't fit into a predefined category? Let's engineer the right solution.",
    offerings: [
      'Custom Software',
      'System Integrations',
      'Internal Business Tools',
      'Operational Digitization',
      'API Development',
      'Database Architecture',
      'Cloud Deployment',
      'Technology Consulting',
    ],
    deliverables: [
      'Custom management platforms',
      'Integrated business systems',
      'Internal productivity applications',
      'Bespoke software solutions',
    ],
    tools: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Docker', 'Git', 'AWS', 'GCP', 'Azure'],
    contactValue: 'Custom Solutions',
  },
];

/** Options for the contact form's "Service Required" select. */
export const CONTACT_SERVICES = [
  'Data Analytics',
  'Business Intelligence',
  'Machine Learning',
  'Computer Vision',
  'Website Development',
  'Web Applications',
  'AI and Automation',
  'Custom Solutions',
  'Other',
] as const;

/** Map a URL-friendly id (?service=machine-learning) to a contact option. */
export function serviceFromParam(param: string | null): string {
  if (!param) return '';
  const byId = SERVICES.find((s) => s.id === param);
  if (byId) return byId.contactValue;
  const direct = CONTACT_SERVICES.find((c) => c.toLowerCase() === param.toLowerCase());
  return direct ?? '';
}

/**
 * Technology stack. `icon` is the export name of an official brand mark from the
 * `simple-icons` package (CC0). When a brand does not publish its mark through
 * simple-icons (e.g. Microsoft, AWS, Tableau), `icon` is null and the UI shows a plain
 * text monogram instead — we never draw imitation logos.
 */
export type Tech = {
  name: string;
  icon: string | null;
  note: string;
};

export type TechCategory = {
  id: string;
  label: string;
  summary: string;
  tools: Tech[];
};

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'data',
    label: 'Data & Analytics',
    summary: 'Collecting, cleaning, querying and explaining business data.',
    tools: [
      { name: 'Python', icon: 'siPython', note: 'Analysis, automation and modelling' },
      { name: 'SQL', icon: null, note: 'Querying and shaping relational data' },
      { name: 'Pandas', icon: 'siPandas', note: 'Tabular data wrangling' },
      { name: 'NumPy', icon: 'siNumpy', note: 'Fast numerical computing' },
      { name: 'Power BI', icon: null, note: 'Interactive business dashboards' },
      { name: 'Tableau', icon: null, note: 'Visual analytics and reporting' },
      { name: 'Excel', icon: null, note: 'Models, reports and handovers' },
      { name: 'Plotly', icon: 'siPlotly', note: 'Interactive charts for the web' },
    ],
  },
  {
    id: 'ml',
    label: 'Machine Learning & AI',
    summary: 'Predictive models, deep learning and computer vision.',
    tools: [
      { name: 'Scikit-learn', icon: 'siScikitlearn', note: 'Classical ML and pipelines' },
      { name: 'XGBoost', icon: null, note: 'Gradient-boosted models for tabular data' },
      { name: 'TensorFlow', icon: 'siTensorflow', note: 'Deep learning at scale' },
      { name: 'PyTorch', icon: 'siPytorch', note: 'Research-grade deep learning' },
      { name: 'Keras', icon: 'siKeras', note: 'Rapid neural-network prototyping' },
      { name: 'OpenCV', icon: 'siOpencv', note: 'Image processing and vision' },
      { name: 'Hugging Face', icon: 'siHuggingface', note: 'Pretrained models and fine-tuning' },
    ],
  },
  {
    id: 'web',
    label: 'Web Development',
    summary: 'Fast, accessible websites and product interfaces.',
    tools: [
      { name: 'React', icon: 'siReact', note: 'Component-based interfaces' },
      { name: 'Next.js', icon: 'siNextdotjs', note: 'SEO-friendly React applications' },
      { name: 'JavaScript', icon: 'siJavascript', note: 'The language of the web' },
      { name: 'TypeScript', icon: 'siTypescript', note: 'Typed, maintainable codebases' },
      { name: 'Node.js', icon: 'siNodedotjs', note: 'Server-side JavaScript' },
      { name: 'Tailwind CSS', icon: 'siTailwindcss', note: 'Utility-first styling' },
      { name: 'HTML', icon: 'siHtml5', note: 'Semantic, accessible markup' },
      { name: 'CSS', icon: 'siCss', note: 'Layout, motion and responsive design' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Databases',
    summary: 'APIs, data models and the services behind the interface.',
    tools: [
      { name: 'FastAPI', icon: 'siFastapi', note: 'High-performance Python APIs' },
      { name: 'Express', icon: 'siExpress', note: 'Lightweight Node.js APIs' },
      { name: 'PostgreSQL', icon: 'siPostgresql', note: 'Reliable relational database' },
      { name: 'MongoDB', icon: 'siMongodb', note: 'Flexible document storage' },
      { name: 'Supabase', icon: 'siSupabase', note: 'Postgres, auth and storage' },
      { name: 'Redis', icon: 'siRedis', note: 'Caching and queues' },
    ],
  },
  {
    id: 'cloud',
    label: 'Automation & Cloud',
    summary: 'Shipping, hosting and connecting systems together.',
    tools: [
      { name: 'Docker', icon: 'siDocker', note: 'Reproducible deployments' },
      { name: 'Git', icon: 'siGit', note: 'Version control' },
      { name: 'GitHub', icon: 'siGithub', note: 'Collaboration and CI' },
      { name: 'AWS', icon: null, note: 'Cloud infrastructure' },
      { name: 'Google Cloud', icon: 'siGooglecloud', note: 'Cloud data and compute' },
      { name: 'Azure', icon: null, note: 'Microsoft cloud services' },
      { name: 'n8n', icon: 'siN8n', note: 'Workflow automation' },
      { name: 'REST APIs', icon: null, note: 'System-to-system integration' },
    ],
  },
];

export const ALL_TECH: Tech[] = TECH_CATEGORIES.flatMap((c) => c.tools);

/** Additional tools referenced by services/projects (not shown in the category grid). */
export const EXTRA_TECH: Tech[] = [
  { name: 'Ultralytics YOLO', icon: 'siUltralytics', note: 'Real-time object detection' },
  { name: 'Jupyter', icon: 'siJupyter', note: 'Exploratory analysis notebooks' },
  { name: 'MLflow', icon: 'siMlflow', note: 'Experiment tracking & model registry' },
  { name: 'LangChain', icon: 'siLangchain', note: 'LLM application framework' },
  { name: 'Looker Studio', icon: 'siLooker', note: 'Shareable reporting dashboards' },
];

export const findTech = (name: string) => [...ALL_TECH, ...EXTRA_TECH].find((t) => t.name === name);

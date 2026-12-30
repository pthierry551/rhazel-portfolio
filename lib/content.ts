import type { IconName } from '@/components/Icon';

export const person = {
  name: 'Rhazel Galura',
  email: 'galurarhazel7@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rhazel-g-7127013b9/',
};

export const roles: { icon: IconName; title: string }[] = [
  { icon: 'robot', title: 'AI developer' },
  { icon: 'code', title: 'Full stack developer' },
  { icon: 'sync', title: 'Automation builder' },
];

export const services: { icon: IconName; title: string; body: string }[] = [
  { icon: 'chat', title: 'AI agents and chatbots', body: 'Assistants that answer from your own documents, call your tools, and hand over to a person when they should.' },
  { icon: 'cogs', title: 'Automation', body: 'Repetitive steps taken off people’s desks: document intake, routing, notifications and reporting.' },
  { icon: 'devices', title: 'Web and mobile applications', body: 'Complete products, from software architecture and interface through to testing and release.' },
  { icon: 'server', title: 'Backends and integrations', body: 'APIs and services in Python and PHP, connected to the systems you already run, on Docker, AWS or Azure.' },
];

/** Shown as logo cards. Each logo is public/skills/<logo>.svg. */
export const technologies = [
  { name: 'Python', logo: 'python' },
  { name: 'JavaScript', logo: 'javascript' },
  { name: 'PHP', logo: 'php' },
  { name: 'Java', logo: 'java' },
  { name: 'React', logo: 'react' },
  { name: 'Next.js', logo: 'nextjs' },
  { name: 'FastAPI', logo: 'fastapi' },
  { name: 'Android', logo: 'android' },
  { name: 'PyTorch', logo: 'pytorch' },
  { name: 'TensorFlow', logo: 'tensorflow' },
  { name: 'scikit-learn', logo: 'scikit-learn' },
  { name: 'Hugging Face', logo: 'hugging-face' },
  { name: 'OpenCV', logo: 'opencv' },
  { name: 'Azure', logo: 'azure' },
  { name: 'AWS', logo: 'aws' },
  { name: 'Docker', logo: 'docker' },
  { name: 'GitHub Actions', logo: 'github-actions' },
  { name: 'Power BI', logo: 'power-bi' },
];

/** Skills without a logo, listed under the cards. */
export const skillGroups = [
  { label: 'AI and machine learning', items: ['RAG', 'AI agents', 'Prompt engineering', 'LoRA fine-tuning', 'Embeddings', 'Vector databases', 'NLP', 'Computer vision', 'OCR', 'YOLO', 'Recommendation systems'] },
  { label: 'Software', items: ['REST APIs', 'Microservices', 'Software architecture', 'Mobile development', 'Website design', 'Software testing'] },
  { label: 'Cloud and DevOps', items: ['Azure OpenAI', 'Azure AI Search', 'S3', 'EC2', 'Lambda', 'SageMaker', 'Vertex AI', 'CI/CD', 'Monitoring'] },
  { label: 'Data', items: ['SQL', 'ETL', 'Synapse', 'Data Factory', 'BigQuery', 'Predictive analytics'] },
];

export const career = [
  {
    when: 'February 2026 to present',
    title: 'Senior AI Fullstack Engineer',
    org: 'QTX Group',
    body: 'Azure AI and Microsoft Fabric solutions for client organisations.',
    tags: ['Azure AI', 'Microsoft Fabric'],
  },
  {
    when: 'Client work at QTX Group',
    title: 'BaptistCare',
    org: 'Retrieval assistant',
    body: 'A RAG assistant on Azure OpenAI and Azure AI Search, with document intelligence, a FastAPI service and a React and Next.js interface.',
    tags: ['Azure OpenAI', 'Azure AI Search', 'FastAPI', 'Next.js'],
  },
  {
    when: 'Client work at QTX Group',
    title: 'Whiddon',
    org: 'Data platform',
    body: 'A data platform on Azure Synapse and Azure Data Factory, with Power BI reporting and predictive analytics.',
    tags: ['Synapse', 'Data Factory', 'Power BI'],
  },
  {
    when: 'March 2021 to January 2026',
    title: 'Senior AI Fullstack Engineer',
    org: 'Accenture',
    body: 'Machine learning and fraud detection, then LLM applications, retrieval, fine-tuning and AI agents, for healthcare, fintech, e-commerce and logistics.',
    tags: ['Machine learning', 'Fraud detection', 'LLM applications', 'Fine-tuning', 'AI agents'],
  },
];

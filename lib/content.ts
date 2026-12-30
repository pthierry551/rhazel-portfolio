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

/**
 * Skills from the profile, the QTX and Accenture roles, or the projects in
 * lib/projects.ts, with AI first. Each logo is public/skills/<logo>.svg.
 */
export const technologies = [
  { name: 'AI agents', logo: 'ai-agents' },
  { name: 'RAG', logo: 'rag' },
  { name: 'AI chatbots', logo: 'ai-chatbots' },
  { name: 'LLM fine-tuning', logo: 'fine-tuning' },
  { name: 'Prompt engineering', logo: 'prompt-engineering' },
  { name: 'AI automation', logo: 'ai-automation' },
  { name: 'Agent orchestration', logo: 'agent-orchestration' },
  { name: 'Vector databases', logo: 'vector-databases' },
  { name: 'Machine learning', logo: 'machine-learning' },
  { name: 'NLP', logo: 'nlp' },
  { name: 'Computer vision', logo: 'computer-vision' },
  { name: 'Document intelligence', logo: 'document-intelligence' },
  { name: 'Python', logo: 'python' },
  { name: 'OpenAI', logo: 'openai' },
  { name: 'PyTorch', logo: 'pytorch' },
  { name: 'TensorFlow', logo: 'tensorflow' },
  { name: 'Hugging Face', logo: 'hugging-face' },
  { name: 'scikit-learn', logo: 'scikit-learn' },
  { name: 'Azure', logo: 'azure' },
  { name: 'AWS', logo: 'aws' },
  { name: 'Docker', logo: 'docker' },
  { name: 'FastAPI', logo: 'fastapi' },
  { name: 'Power BI', logo: 'power-bi' },
  { name: 'PHP', logo: 'php' },
  { name: 'React', logo: 'react' },
  { name: 'Next.js', logo: 'nextjs' },
  { name: 'TypeScript', logo: 'typescript' },
  { name: 'PostgreSQL', logo: 'postgresql' },
  { name: 'MySQL', logo: 'mysql' },
  { name: 'Redis', logo: 'redis' },
];

/** Skills from the same sources that have no card, listed underneath. */
export const skillGroups = [
  { label: 'AI', items: ['AI development', 'AI integration', 'Embeddings', 'Fraud detection'] },
  { label: 'Software', items: ['Software development', 'Software architecture', 'Web development', 'Website design', 'Mobile app development', 'Backend development', 'Software testing'] },
  { label: 'APIs', items: ['API development', 'API integration', 'REST APIs', 'Webhooks', 'WebSockets', 'MCP servers'] },
  { label: 'Data and cloud', items: ['Data analysis', 'Predictive analytics', 'Azure AI Search', 'Microsoft Fabric', 'Azure Synapse', 'Azure Data Factory'] },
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

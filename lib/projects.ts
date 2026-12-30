export type Project = {
  slug: string;
  title: string;
  color: string;
  ink: string;
  summary: string;
  value: string;
  problem: string;
  users: string;
  features: string[];
  flow: { step: string; detail: string }[];
  stack: string[];
  hint: string;
  reference: { name: string; note: string; links: { label: string; href: string }[] };
};

export const projects: Project[] = [
  {
    slug: 'workflow-builder',
    title: 'AI workflow builder',
    color: '#2f4be0',
    ink: '#ffffff',
    summary: 'A visual canvas for building AI agents. Connect a trigger, a knowledge base and a model, then run it and read exactly what each step did.',
    value: 'Less manual work, because the routine decisions run themselves.',
    problem: 'Teams have repetitive decisions that a language model could handle, but every new assistant becomes a one-off script that nobody else can read, change or audit.',
    users: 'Operations teams who own the process, and the developers who support them.',
    features: ['Visual workflow builder', 'Custom chatbots', 'Document upload and knowledge base', 'Choice of LLM provider', 'Execution history', 'Agent configuration', 'Usage analytics'],
    flow: [
      { step: 'Canvas', detail: 'React editor saves the workflow as a graph' },
      { step: 'Runner', detail: 'FastAPI walks the graph one node at a time' },
      { step: 'Knowledge', detail: 'pgvector finds the relevant passages' },
      { step: 'Model', detail: 'The chosen provider answers with that context' },
      { step: 'History', detail: 'PostgreSQL keeps every input and output' },
    ],
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'pgvector', 'Docker', 'AWS'],
    hint: 'Run the workflow, drag the nodes, or switch a step off and run it again.',
    reference: { name: 'Dify', note: 'an open-source AI workflow platform', links: [{ label: 'Website', href: 'https://dify.ai/' }, { label: 'Source', href: 'https://github.com/langgenius/dify' }] },
  },
  {
    slug: 'document-processing',
    title: 'Document intelligence',
    color: '#ff6a48',
    ink: '#101010',
    summary: 'Turns invoices, receipts and scans into structured data, and sends only the uncertain fields to a person to check.',
    value: 'Less data entry, fewer errors and a faster turnaround.',
    problem: 'Invoices and records arrive as PDFs and scans, then someone types them into another system. It is slow, and mistakes surface weeks later.',
    users: 'Finance and administration teams who handle paperwork in volume.',
    features: ['AI-powered OCR', 'Document classification', 'Custom extraction schemas', 'Invoice and receipt processing', 'Confidence scoring', 'Human verification and correction', 'JSON, CSV and Excel export', 'Document processing API'],
    flow: [
      { step: 'Upload', detail: 'Files land in S3 and join a Celery queue' },
      { step: 'Clean', detail: 'OpenCV straightens and sharpens the scan' },
      { step: 'Read', detail: 'PaddleOCR returns text with its position' },
      { step: 'Extract', detail: 'An LLM fills the schema and scores each field' },
      { step: 'Review', detail: 'Low scores go to a person, the rest go out' },
    ],
    stack: ['Python', 'FastAPI', 'React', 'OpenCV', 'PaddleOCR', 'LLMs', 'PostgreSQL', 'Celery', 'Redis', 'Docker', 'AWS S3'],
    hint: 'Hover a field to find it on the page, correct the flagged one, then export.',
    reference: { name: 'DocuPipe', note: 'a commercial document processing platform', links: [{ label: 'Website', href: 'https://www.docupipe.ai/' }, { label: 'Documentation', href: 'https://docs.docupipe.ai/docs/getting-started' }] },
  },
  {
    slug: 'support-assistant',
    title: 'AI customer support',
    color: '#f4a6c6',
    ink: '#101010',
    summary: 'A support assistant that answers from the help centre, shows its source, and hands over to a person when it isn’t sure.',
    value: 'Less repetitive support work and quicker replies.',
    problem: 'Support teams answer the same few questions all day, while the customers who need real help wait in the same queue.',
    users: 'Support teams, and the customers writing in to them.',
    features: ['AI support chatbot', 'RAG knowledge retrieval', 'Conversation memory', 'Ticket classification', 'Handoff to a human agent', 'Sentiment analysis', 'Multilingual support', 'Support analytics', 'Embeddable website widget'],
    flow: [
      { step: 'Widget', detail: 'A React chat embedded on any site' },
      { step: 'Triage', detail: 'Topic and sentiment are classified first' },
      { step: 'Retrieve', detail: 'pgvector searches the help centre' },
      { step: 'Answer', detail: 'OpenAI replies from those passages only' },
      { step: 'Handoff', detail: 'No good source means a person takes over' },
    ],
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'pgvector', 'Redis', 'OpenAI', 'Docker', 'AWS'],
    hint: 'Ask about a refund, a delivery or a password. Then ask something it can’t know.',
    reference: { name: 'Chatwoot Captain', note: 'the AI assistant in the open-source Chatwoot platform', links: [{ label: 'Website', href: 'https://www.chatwoot.com/captain' }, { label: 'Source', href: 'https://github.com/chatwoot/chatwoot' }] },
  },
  {
    slug: 'business-platform',
    title: 'Business management',
    color: '#f6c62f',
    ink: '#101010',
    summary: 'Customers, stock and invoicing in one place, so a sale updates the shelf, the books and the dashboard at once.',
    value: 'Simpler operations, with one set of numbers.',
    problem: 'Small companies run on separate spreadsheets for stock, customers and invoices, and those spreadsheets stop agreeing with each other.',
    users: 'Owners, sales staff and warehouse staff at small and mid-sized companies.',
    features: ['Business dashboard', 'Customer and employee records', 'Inventory management', 'Invoice generation', 'Payment integration', 'Automated notifications', 'Role-based access control'],
    flow: [
      { step: 'Interface', detail: 'React screens shaped by the user’s role' },
      { step: 'API', detail: 'Laravel checks permissions on every request' },
      { step: 'Records', detail: 'MySQL updates invoice and stock together' },
      { step: 'Payments', detail: 'The provider confirms and closes the invoice' },
      { step: 'Alerts', detail: 'Low stock and late payments notify staff' },
    ],
    stack: ['PHP', 'Laravel', 'React', 'MySQL', 'REST APIs', 'Docker'],
    hint: 'Add items and issue the invoice. Stock and revenue move together.',
    reference: { name: 'Dolibarr', note: 'an open-source ERP and CRM', links: [{ label: 'Website', href: 'https://www.dolibarr.org/' }, { label: 'Source', href: 'https://github.com/Dolibarr/dolibarr' }] },
  },
  {
    slug: 'fleet-tracking',
    title: 'Fleet tracking',
    color: '#0b6b60',
    ink: '#ffffff',
    summary: 'Live vehicle positions, route replay and maintenance alerts for dispatchers, with a companion app for drivers.',
    value: 'Clearer operations and better use of every vehicle.',
    problem: 'Dispatchers phone drivers to find out where they are, and learn that a vehicle needs service when it breaks down.',
    users: 'Dispatchers, fleet managers and drivers.',
    features: ['Real-time vehicle tracking', 'Interactive maps', 'Fleet dashboard', 'Driver mobile app', 'Route history and replay', 'Maintenance alerts', 'Fuel consumption analytics', 'Downloadable reports'],
    flow: [
      { step: 'Driver app', detail: 'React Native reports the position' },
      { step: 'Ingest', detail: 'FastAPI validates and stores each point' },
      { step: 'History', detail: 'PostgreSQL holds routes and readings' },
      { step: 'Stream', detail: 'WebSockets push changes to dispatch' },
      { step: 'Dashboard', detail: 'React draws the map, alerts and reports' },
    ],
    stack: ['Python', 'FastAPI', 'React', 'React Native', 'PostgreSQL', 'WebSockets', 'Docker', 'AWS'],
    hint: 'Pick a vehicle, or drag the timeline to replay the last hour.',
    reference: { name: 'Traccar', note: 'an open-source GPS tracking platform', links: [{ label: 'Website', href: 'https://www.traccar.org/' }, { label: 'Live demo', href: 'https://www.traccar.org/demo-server/' }, { label: 'Source', href: 'https://github.com/traccar/traccar' }] },
  },
];

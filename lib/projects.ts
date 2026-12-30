export type Project = {
  slug: string;
  name: string;
  kind: string;
  color: string;
  ink: string;
  summary: string;
  image: { src: string; width: number; height: number; alt: string };
  problem: string;
  users: string;
  value: string;
  features: string[];
  flow: { step: string; detail: string }[];
  tech: string[];
  /** What Rhazel worked on. Shown on the case study once filled in. */
  contribution?: string;
  hint: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: 'dify',
    name: 'Dify',
    kind: 'AI agents and workflow automation',
    color: '#cdd8ff',
    ink: '#17123d',
    summary: 'An open-source platform for building AI agents and workflows. Teams connect models, tools and their own data in a visual editor, then publish the result as a web app or an API.',
    image: { src: '/work/dify.png', width: 1328, height: 896, alt: 'Dify’s visual workflow editor, with the node menu open beside a test run' },
    problem: 'Getting from an AI prototype to something a team can run usually means rebuilding it: model access, retrieval, tools, logging and deployment all have to be added by hand.',
    users: 'Teams building AI applications, from people working without code to developers calling the API.',
    value: 'One workspace covers the path from first draft to a published, monitored application.',
    features: ['Visual workflow editor', 'Agents with tools and skills', 'Knowledge bases and RAG', 'Chatflows that keep context', 'Hosted and self-run models', 'Web app, embed and API publishing', 'Run logs and token usage'],
    flow: [
      { step: 'Trigger', detail: 'A message, webhook or schedule starts the run' },
      { step: 'Knowledge', detail: 'Relevant passages are pulled from indexed files' },
      { step: 'Model', detail: 'The chosen model works with that context' },
      { step: 'Tools', detail: 'Agents call APIs and MCP servers' },
      { step: 'Publish', detail: 'Delivered as an app or API, with logs' },
    ],
    tech: ['Python', 'TypeScript', 'React', 'PostgreSQL', 'Redis', 'Docker'],
    hint: 'Run the workflow, drag the nodes, or switch a step off and run it again.',
    links: [{ label: 'Website', href: 'https://dify.ai/' }, { label: 'Source', href: 'https://github.com/langgenius/dify' }],
  },
  {
    slug: 'docupipe',
    name: 'DocuPipe',
    kind: 'Intelligent document processing',
    color: '#ffd0c2',
    ink: '#17123d',
    summary: 'A document AI platform that turns invoices, medical records, contracts and scans into consistent structured data, whatever the layout or language.',
    image: { src: '/work/docupipe.png', width: 1800, height: 1125, alt: 'DocuPipe showing the fields extracted from an invoice' },
    problem: 'The same information arrives in endless layouts, including handwriting, tables and checkboxes. Typing it into another system is slow and lets errors through.',
    users: 'Finance, healthcare, logistics and real estate teams, and developers adding extraction to their own products.',
    value: 'Less manual data entry, fewer processing errors and a faster turnaround.',
    features: ['Extraction with custom schemas', 'Handwriting, tables and checkboxes', 'More than 100 languages', 'Document classification', 'Splitting and merging', 'Visual review', 'Webhooks and no-code integrations'],
    flow: [
      { step: 'Upload', detail: 'Documents and scans arrive in any format' },
      { step: 'Split', detail: 'Mixed files are separated by their content' },
      { step: 'Classify', detail: 'Each document is matched to a type' },
      { step: 'Extract', detail: 'The schema for that type is applied' },
      { step: 'Deliver', detail: 'Results are reviewed or sent by webhook' },
    ],
    tech: ['REST API', 'Webhooks', 'MCP server', 'Make', 'Power Automate'],
    hint: 'Hover a field to find it on the page, correct the flagged one, then export.',
    links: [{ label: 'Website', href: 'https://www.docupipe.ai/' }, { label: 'Documentation', href: 'https://docs.docupipe.ai/docs/getting-started' }],
  },
  {
    slug: 'chatwoot-captain',
    name: 'Chatwoot Captain',
    kind: 'AI customer support',
    color: '#fbd3e3',
    ink: '#17123d',
    summary: 'The AI agent inside Chatwoot, the open-source support platform. It answers customers from the help center, assists human agents, and hands over when a person is needed.',
    image: { src: '/work/chatwoot-captain.png', width: 2880, height: 1554, alt: 'The Chatwoot inbox, with a customer conversation and contact details open' },
    problem: 'Support teams answer the same questions all day across chat, email and social channels, while customers with harder problems wait in the same queue.',
    users: 'Support teams, and the customers writing in to them.',
    value: 'Routine questions are resolved automatically, so agents can focus on complex conversations.',
    features: ['AI assistant for first replies', 'Copilot for human agents', 'Suggested FAQs from real questions', 'Memory of past conversations', 'Handoff to a person', 'Replies in any language', 'One inbox for every channel'],
    flow: [
      { step: 'Message', detail: 'A customer writes in on any channel' },
      { step: 'Understand', detail: 'Captain reads it with past context' },
      { step: 'Answer', detail: 'Replies from the help center and FAQs' },
      { step: 'Handoff', detail: 'A teammate takes over when needed' },
      { step: 'Learn', detail: 'Common gaps become suggested FAQs' },
    ],
    tech: ['Ruby on Rails', 'Vue.js', 'JavaScript', 'PostgreSQL', 'Redis', 'Docker'],
    hint: 'Ask about a refund, a delivery or a password. Then ask something it can’t know.',
    links: [{ label: 'Website', href: 'https://www.chatwoot.com/captain' }, { label: 'Source', href: 'https://github.com/chatwoot/chatwoot' }],
  },
  {
    slug: 'dolibarr',
    name: 'Dolibarr',
    kind: 'Business management',
    color: '#ffe999',
    ink: '#17123d',
    summary: 'An open-source ERP and CRM that brings contacts, quotes, orders, invoices, stock, projects and accounting into one web application.',
    image: { src: '/work/dolibarr.jpg', width: 1920, height: 1080, alt: 'The Dolibarr dashboard, with order charts, open tasks and module counts' },
    problem: 'Organisations end up entering the same customer, order and stock details into several separate tools, and those tools stop agreeing.',
    users: 'Small, medium and large companies, foundations and freelancers.',
    value: 'No more double entry: the modules share one set of records, and you switch on only what you need.',
    features: ['Customers and suppliers', 'Quotes, orders and invoices', 'Stock management', 'Projects and agenda', 'Accounting', 'Human resources', 'Add-on marketplace and module builder'],
    flow: [
      { step: 'Contact', detail: 'A customer record is created once' },
      { step: 'Quote', detail: 'A proposal is prepared from the catalogue' },
      { step: 'Order', detail: 'An accepted quote becomes an order' },
      { step: 'Stock', detail: 'Shipments update the warehouse' },
      { step: 'Invoice', detail: 'Billing and payments reach the accounts' },
    ],
    tech: ['PHP', 'JavaScript', 'MySQL', 'MariaDB', 'PostgreSQL', 'REST API', 'Docker'],
    hint: 'Add items and issue the invoice. Stock and revenue move together.',
    links: [{ label: 'Website', href: 'https://www.dolibarr.org/' }, { label: 'Source', href: 'https://github.com/Dolibarr/dolibarr' }],
  },
  {
    slug: 'traccar',
    name: 'Traccar',
    kind: 'GPS tracking and fleet management',
    color: '#bdeee4',
    ink: '#17123d',
    summary: 'An open-source GPS tracking platform that supports more than 200 device protocols, with live maps, alerts and reports on the web and on phones.',
    image: { src: '/work/traccar.png', width: 1024, height: 768, alt: 'The Traccar web dashboard, with a device list beside a map of Paris' },
    problem: 'Vehicles and assets carry trackers from many manufacturers, each with its own protocol, so seeing them all in one place is difficult.',
    users: 'Fleet operators, companies running a tracking service, and people tracking their own devices.',
    value: 'Every device on one live map, with alerts for the events that matter.',
    features: ['Real-time tracking', 'Geofences', 'Driver behaviour monitoring', 'Fuel and maintenance alerts', 'Trip and summary reports', 'Excel export', 'Android and iOS apps'],
    flow: [
      { step: 'Device', detail: 'A tracker or phone sends its position' },
      { step: 'Decode', detail: 'The server reads that device’s protocol' },
      { step: 'Store', detail: 'Positions are saved to a SQL database' },
      { step: 'Alert', detail: 'Geofences and events send notifications' },
      { step: 'Map', detail: 'Web and mobile apps update live' },
    ],
    tech: ['Java', 'JavaScript', 'React', 'SQL', 'REST API', 'WebSockets', 'Docker'],
    hint: 'Pick a vehicle, or drag the timeline to replay the last hour.',
    links: [{ label: 'Website', href: 'https://www.traccar.org/' }, { label: 'Live demo', href: 'https://www.traccar.org/demo-server/' }, { label: 'Source', href: 'https://github.com/traccar/traccar' }],
  },
];

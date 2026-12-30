import { BusinessDemo } from './BusinessDemo';
import { DocumentDemo } from './DocumentDemo';
import { FleetDemo } from './FleetDemo';
import { SupportDemo } from './SupportDemo';
import { WorkflowDemo } from './WorkflowDemo';

const demos: Record<string, () => React.ReactNode> = {
  'workflow-builder': WorkflowDemo,
  'document-processing': DocumentDemo,
  'support-assistant': SupportDemo,
  'business-platform': BusinessDemo,
  'fleet-tracking': FleetDemo,
};

export function Demo({ slug }: { slug: string }) {
  const Component = demos[slug];
  return Component ? <Component /> : null;
}

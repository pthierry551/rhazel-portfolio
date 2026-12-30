import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/archivo/wdth.css';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Rhazel Galura', template: '%s | Rhazel Galura' },
  description:
    'AI and full stack developer. AI agents, chatbots, automation, web and mobile applications, backend systems and API integrations.',
  openGraph: {
    title: 'Rhazel Galura, AI and full stack developer',
    description: 'AI agents, automation and full stack software.',
    type: 'website',
  },
};

export const viewport: Viewport = { themeColor: '#e2e9ff', colorScheme: 'light' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

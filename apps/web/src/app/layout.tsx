import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Forge AI | Build Web & Mobile Apps Instantly',
  description: 'Enterprise AI agent system that plans, designs, tests, and deploys SaaS platforms, databases, and mobile applications from a single natural language prompt.',
  keywords: ['AI App Generator', 'Devin Alternative', 'Bolt.new', 'Lovable.dev', 'No Code', 'AI Agent developer', 'Nextjs SaaS creator'],
  authors: [{ name: 'Forge AI Team' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-background text-foreground antialiased selection:bg-purple-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}

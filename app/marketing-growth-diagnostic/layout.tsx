import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Marketing Growth Diagnostic | Siddharth Bhattacharjee',
  description: 'A focused 60-90 minute marketing growth diagnostic to identify the biggest marketing problem, what is causing it, and what to fix first.',
  alternates: { canonical: 'https://www.siddharthbhattacharjee.in/marketing-growth-diagnostic' },
  openGraph: {
    title: 'Marketing Growth Diagnostic | Siddharth Bhattacharjee',
    description: 'Find out what is getting in the way of growth and what to fix first.',
    url: 'https://www.siddharthbhattacharjee.in/marketing-growth-diagnostic',
    siteName: 'Siddharth Bhattacharjee',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function MarketingGrowthDiagnosticLayout({ children }: { children: React.ReactNode }) {
  return children;
}

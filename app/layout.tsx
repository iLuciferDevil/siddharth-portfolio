import type { Metadata } from 'next';
import './globals.css';
import './insights.css';
import './resource-gate.css';
import './resource-gate-overrides.css';
import './book.css';
import './commercial.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Analytics from '../components/Analytics';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.siddharthbhattacharjee.in'),
  title: { default: 'Siddharth Bhattacharjee | Growth & Performance Marketing Consultant', template: '%s | Siddharth Bhattacharjee' },
  description: 'Growth and performance marketing consultant, author and strategist with 13+ years of experience. Acquisition, lifecycle, attribution, ecommerce and marketing operating systems.',
  keywords: ['marketing consultant India','growth marketing consultant','B2B marketing consultant','fractional marketing leader','performance marketing leader','marketing operating system','brand positioning consultant','product marketing consultant','Siddharth Bhattacharjee'],
  openGraph: { title: 'Siddharth Bhattacharjee | Marketing Consultant', description: 'Find the growth problem that is costing you the most - then fix it.', url: 'https://www.siddharthbhattacharjee.in', siteName: 'Siddharth Bhattacharjee', type: 'website', images: ['/siddharth-bhattacharjee.jpg'] },
  twitter: { card: 'summary_large_image', title: 'Siddharth Bhattacharjee | Marketing Consultant', description: 'Find the growth problem that is costing you the most - then fix it.', images: ['/siddharth-bhattacharjee.jpg'] },
  robots: { index: true, follow: true },
  verification: { google: 'icSOgF7PEnrS5H5keu90qy5ZE0Ry9dlNaaXVmucSvuA', other: { 'msvalidate.01': '814315011543B02D103BCE939C93899E' } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const person = {'@context':'https://schema.org','@type':'Person','@id':'https://www.siddharthbhattacharjee.in/#person','name':'Siddharth Bhattacharjee','url':'https://www.siddharthbhattacharjee.in','jobTitle':'Growth and Performance Marketing Consultant','description':'Growth and performance marketing strategist, consultant and author of The Sovereign Brand, with experience across Amazon, Qubo and multi-brand growth.','image':'https://www.siddharthbhattacharjee.in/siddharth-bhattacharjee.jpg','knowsAbout':['Performance marketing','Marketing attribution','Lifecycle marketing','Ecommerce growth','Marketing operating systems','Marketing strategy','B2B marketing','B2C marketing','Growth marketing','Brand strategy','Product marketing','Go-to-market strategy','CRM','SEO','AI marketing']};
  const book = {'@context':'https://schema.org','@type':'Book','name':'The Sovereign Brand: Building Brands in the Age of AI','author':{'@type':'Person','@id':'https://www.siddharthbhattacharjee.in/#person','name':'Siddharth Bhattacharjee'},'bookFormat':'https://schema.org/EBook','url':'https://www.siddharthbhattacharjee.in/book'};
  return <html lang="en"><body><Header />{children}<div className="site-foot"><Footer /></div><Analytics /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(book) }} /></body></html>;
}

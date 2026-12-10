import type {MetadataRoute} from 'next';
import {posts} from '../lib/posts';
import {caseStudies} from '../lib/case-studies';
import {resources} from '../lib/resources';
import {memos} from '../lib/memos';
import {bookGuides} from '../lib/book-guides';

export default function sitemap():MetadataRoute.Sitemap{
 const base='https://www.siddharthbhattacharjee.in';
 return [
  {url:`${base}/`,changeFrequency:'weekly',priority:1},
  {url:`${base}/about`,changeFrequency:'monthly',priority:.9},
  {url:`${base}/services`,changeFrequency:'monthly',priority:.9},
  {url:`${base}/marketing-growth-diagnostic`,changeFrequency:'weekly',priority:1},
  {url:`${base}/case-studies`,changeFrequency:'monthly',priority:.95},
  {url:`${base}/case-studies/growth-operating-system`,lastModified:new Date('2026-10-27'),changeFrequency:'monthly',priority:.85},
  {url:`${base}/book`,changeFrequency:'monthly',priority:.9},
  {url:`${base}/memos`,changeFrequency:'weekly',priority:.85},
  {url:`${base}/blog`,changeFrequency:'weekly',priority:.85},
  {url:`${base}/resources`,changeFrequency:'monthly',priority:.75},
  ...posts.map(p=>({url:`${base}/blog/${p.slug}`,lastModified:new Date(p.updated),changeFrequency:'monthly' as const,priority:.8})),
  ...caseStudies.map(c=>({url:`${base}/case-studies/${c.slug}`,changeFrequency:'monthly' as const,priority:.7})),
  ...memos.map(m=>({url:`${base}/memos/${m.slug}`,changeFrequency:'monthly' as const,priority:.7})),
  ...bookGuides.map(g=>({url:`${base}/book/guides/${g.slug}`,changeFrequency:'monthly' as const,priority:.75})),
  ...resources.map(r=>({url:`${base}/resources/${r.slug}`,changeFrequency:'monthly' as const,priority:.65}))
 ];
}

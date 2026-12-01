import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import {
  JOURNAL_ARTICLES,
  JournalCategory,
  getPropertyById,
} from '../data/hospitality';
import { Link } from '../lib/router';

const CATEGORIES: Array<'All' | JournalCategory> = [
  'All',
  'Architecture',
  'Craft',
  'Seasonality',
  'Gastronomy',
];

export function JournalPage() {
  const [category, setCategory] = useState<'All' | JournalCategory>('All');

  const filtered =
    category === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === category);

  const [lead, ...rest] = filtered;

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
      <header className="flex flex-col gap-6 border-b border-[#171816]/12 pb-12 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Kiriya Monograph</p>
          <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-tight text-[#171816]">
            Field notes on timber, micro-seasons, and quiet space.
          </h1>
        </div>

        <div
          role="group"
          aria-label="Filter journal essays by topic"
          className="flex flex-wrap items-center gap-1 bg-[#ECEAE2] p-1 self-start lg:self-auto"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-[#2B3B34] text-[#F6F5F0]'
                  : 'text-[#5C5E58] hover:text-[#171816]'
              }`}
            >
              {cat === 'All' ? 'All Essays' : cat}
            </button>
          ))}
        </div>
      </header>

      {lead && (
        <article className="mt-14 grid grid-cols-1 items-stretch gap-10 border-b border-[#171816]/12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link to={`/journal/${lead.slug}`} className="block h-full">
              <EditorialImage
                src={lead.image}
                alt={lead.imageAlt}
                aspectClassName="aspect-[16/10] lg:h-full"
                priority
              />
            </Link>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs text-[#5C5E58]">
                {lead.category} · {lead.publishedDate} · {lead.readTime}
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-normal leading-snug text-[#171816]">
                <Link to={`/journal/${lead.slug}`} className="hover:text-[#2B3B34] transition-colors">
                  {lead.title}
                </Link>
              </h2>
              <p className="text-sm leading-relaxed text-[#5C5E58]">{lead.subtitle}</p>
              <p className="text-sm leading-relaxed text-[#171816]">{lead.paragraphs[0]}</p>
            </div>
            <div className="flex items-center justify-between border-t border-[#171816]/10 pt-4">
              <span className="text-xs text-[#5C5E58]">Words by {lead.author}</span>
              <Link
                to={`/journal/${lead.slug}`}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#2B3B34] hover:opacity-75"
              >
                <span>Read essay</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
          {rest.map((article) => (
            <article key={article.id} className="group flex flex-col justify-between space-y-4">
              <div>
                <Link to={`/journal/${article.slug}`} className="block">
                  <EditorialImage
                    src={article.image}
                    alt={article.imageAlt}
                    aspectClassName="aspect-[4/3]"
                  />
                </Link>
                <p className="mt-4 text-xs text-[#5C5E58]">
                  {article.category} · {article.publishedDate} · {article.readTime}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-[#171816]">
                  <Link
                    to={`/journal/${article.slug}`}
                    className="group-hover:text-[#2B3B34] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5E58]">{article.subtitle}</p>
              </div>
              <div className="border-t border-[#171816]/10 pt-3 flex items-center justify-between text-xs">
                <span className="text-[#5C5E58]">{article.author}</span>
                <Link
                  to={`/journal/${article.slug}`}
                  className="font-medium text-[#2B3B34] hover:opacity-75"
                >
                  Read essay →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function ArticleDetailPage({ slug }: { slug: string }) {
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug) ?? JOURNAL_ARTICLES[0];
  const relatedProperty = getPropertyById(article.relatedPropertyId);
  const moreEssays = JOURNAL_ARTICLES.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <div>
      <article className="mx-auto max-w-[1440px] px-6 py-12 lg:px-12 lg:py-20">
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 text-xs text-[#5C5E58] hover:text-[#171816] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Journal</span>
        </Link>

        <header className="mx-auto mt-10 max-w-3xl space-y-5">
          <p className="text-xs text-[#5C5E58]">
            {article.category} · {article.publishedDate} · {article.readTime}
          </p>
          <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-tight text-[#171816]">
            {article.title}
          </h1>
          <p className="text-lg leading-relaxed text-[#5C5E58]">{article.subtitle}</p>
          <div className="flex flex-wrap gap-6 border-y border-[#171816]/12 py-3 text-xs text-[#5C5E58]">
            <span>Text: {article.author}</span>
            <span>Photography: {article.photographer}</span>
            {relatedProperty && (
              <Link
                to={`/properties/${relatedProperty.slug}`}
                className="text-[#2B3B34] hover:underline"
              >
                Featured Sanctuary: {relatedProperty.name}
              </Link>
            )}
          </div>
        </header>

        <div className="mx-auto mt-10 max-w-5xl">
          <EditorialImage
            src={article.image}
            alt={article.imageAlt}
            aspectClassName="aspect-[16/9]"
            priority
          />
        </div>

        <div className="mx-auto mt-12 max-w-[65ch] space-y-7">
          <p className="font-serif text-2xl italic leading-relaxed text-[#171816] border-y border-[#171816]/12 py-6">
            “{article.pullQuote}”
          </p>

          {article.paragraphs.map((para, idx) => (
            <p key={idx} className="text-base leading-[1.8] text-[#171816]">
              {para}
            </p>
          ))}
        </div>
      </article>

      <section className="border-t border-[#171816]/10 bg-[#ECEAE2]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="font-serif text-2xl text-[#171816]">Further Reading</h2>
            <Link to="/journal" className="text-xs font-medium text-[#2B3B34]">
              All essays →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {moreEssays.map((item) => (
              <Link
                key={item.id}
                to={`/journal/${item.slug}`}
                className="border border-[#171816]/12 bg-[#F6F5F0] p-6 space-y-2 hover:border-[#2B3B34] transition-colors"
              >
                <p className="text-xs text-[#5C5E58]">
                  {item.category} · {item.readTime}
                </p>
                <h3 className="font-serif text-2xl text-[#171816]">{item.title}</h3>
                <p className="text-sm text-[#5C5E58]">{item.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

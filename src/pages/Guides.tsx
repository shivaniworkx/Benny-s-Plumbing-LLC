import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import { PageHero, CallBanner } from '@/components/Sections';
import { SITE } from '@/data/site';
import { guides } from '@/data/guides';
import { ArrowRight, BookOpen } from 'lucide-react';

export default function Guides() {
  return (
    <>
      <Seo
        title={`Plumbing Tips & Homeowner Guides | ${SITE.name}`}
        description={`Helpful plumbing guides for ${SITE.baseCity} and ${SITE.region} homeowners—covering drain cleaning, water heaters, slab leaks, and sewer line care.`}
        path="/guides"
      />
      <JsonLd type="services" crumbs={[{ name: 'Plumbing Guides', path: '/guides' }]} />

      <PageHero
        eyebrow="Homeowner Resources"
        title="Plumbing Guides & Troubleshooting Tips"
        description={`Practical answers to common plumbing questions from ${SITE.name} in ${SITE.baseCity}, AZ.`}
        crumbs={[{ name: 'Plumbing Guides', path: '/guides' }]}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <article
                key={g.slug}
                className="group flex flex-col justify-between rounded-2xl border border-navy-100 bg-white p-7 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-aqua-600">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5" />
                      {g.category}
                    </span>
                    <span className="text-charcoal-400">{g.readTime}</span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-bold text-navy-900 group-hover:text-problue-600">
                    <Link to={`/guides/${g.slug}`}>{g.title}</Link>
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-charcoal-600">{g.summary}</p>
                </div>
                <Link
                  to={`/guides/${g.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-problue-600 group-hover:text-aqua-600"
                >
                  Read Guide
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CallBanner />
    </>
  );
}

import { Link, useParams } from 'react-router-dom';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import { PageHero, CallBanner } from '@/components/Sections';
import { SITE } from '@/data/site';
import { guideBySlug, guides } from '@/data/guides';
import { Phone, ArrowRight } from 'lucide-react';

export default function GuideDetail() {
  const { slug } = useParams();
  const guide = slug ? guideBySlug(slug) : undefined;

  if (!guide) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-32 text-center">
        <h1 className="font-display text-3xl font-extrabold text-navy-900">Guide not found</h1>
        <p className="mt-4 text-charcoal-600">
          The plumbing guide you're looking for doesn't exist.{' '}
          <Link to="/guides" className="font-semibold text-problue-600 underline">
            Browse all plumbing guides
          </Link>
          .
        </p>
      </div>
    );
  }

  const relatedGuides = guides.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <>
      <Seo title={guide.metaTitle} description={guide.metaDescription} path={`/guides/${guide.slug}`} />
      <JsonLd
        type="about"
        crumbs={[
          { name: 'Plumbing Guides', path: '/guides' },
          { name: guide.title, path: `/guides/${guide.slug}` },
        ]}
      />

      <PageHero
        eyebrow={`${guide.category} · ${guide.readTime}`}
        title={guide.title}
        description={guide.summary}
        crumbs={[
          { name: 'Plumbing Guides', path: '/guides' },
          { name: guide.title, path: `/guides/${guide.slug}` },
        ]}
      />

      <article className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {guide.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-display text-2xl font-extrabold text-navy-900">{sec.heading}</h2>
                <p className="mt-3 text-[17px] leading-relaxed text-charcoal-700">{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-navy-100 bg-navy-50 p-8">
            <h2 className="font-display text-xl font-extrabold text-navy-900">Need Help With This Issue?</h2>
            <p className="mt-2 leading-relaxed text-charcoal-700">
              Speak directly with {SITE.name} in {SITE.baseCity}, AZ or explore our related service page.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={SITE.phoneTel}
                className="inline-flex items-center gap-2 rounded-xl bg-aqua-500 px-6 py-3.5 font-bold text-white shadow-card transition-all hover:bg-aqua-600"
              >
                <Phone className="h-5 w-5" />
                Call {SITE.phoneDisplay}
              </a>
              <Link
                to={`/${guide.relatedServiceSlug}-glendale-az`}
                className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-6 py-3.5 font-bold text-navy-900 shadow-card transition-colors hover:border-aqua-400 hover:text-problue-600"
              >
                {guide.relatedServiceLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-14 border-t border-navy-100 pt-10">
            <h2 className="font-display text-xl font-extrabold text-navy-900">More Plumbing Guides</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {relatedGuides.map((rg) => (
                <Link
                  key={rg.slug}
                  to={`/guides/${rg.slug}`}
                  className="rounded-xl border border-navy-100 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-lg"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-aqua-600">{rg.category}</p>
                  <p className="mt-1.5 font-display text-base font-bold text-navy-900">{rg.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CallBanner />
    </>
  );
}

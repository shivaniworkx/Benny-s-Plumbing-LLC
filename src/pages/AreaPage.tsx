import { Link, useParams } from 'react-router-dom';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import { PageHero, SectionHeading, CallBanner, FaqList, LinkCardGrid } from '@/components/Sections';
import { SITE } from '@/data/site';
import { services } from '@/data/services';
import { areas, areaBySlug } from '@/data/areas';
import { Phone, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function AreaPage({ areaSlug }: { areaSlug: string }) {
  const area = areaBySlug(areaSlug);

  if (!area) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-32 text-center">
        <h1 className="font-display text-3xl font-extrabold text-navy-900">Area not found</h1>
        <p className="mt-4 text-charcoal-600">
          The page you're looking for doesn't exist.{' '}
          <Link to="/service-areas" className="font-semibold text-problue-600 underline">View all service areas</Link>.
        </p>
      </div>
    );
  }

  const cityLine = `${area.name}, AZ`;
  const otherAreas = areas.filter((a) => a.slug !== area.slug).slice(0, 6);

  return (
    <>
      <Seo
        title={`Plumber in ${cityLine} | ${SITE.name}`}
        description={`${area.intro} Call ${SITE.phoneDisplay} for plumbing service in ${cityLine} and ${area.county}.`}
        path={`/plumber-${area.slug}`}
      />
      <JsonLd
        type="location"
        crumbs={[
          { name: 'Service Areas', path: '/service-areas' },
          { name: `Plumber in ${cityLine}`, path: `/plumber-${area.slug}` },
        ]}
      />

      <PageHero
        eyebrow={`Serving ${cityLine} · ${area.county}`}
        title={`Plumber in ${cityLine}`}
        description={area.intro}
        image="https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=1600"
        imageAlt={`Plumber working on residential plumbing in ${area.name}, Arizona`}
        crumbs={[
          { name: 'Service Areas', path: '/service-areas' },
          { name: area.name, path: `/${area.slug}` },
        ]}
      />

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <SectionHeading eyebrow="Local Plumbing Service" title={`Your Local Plumber in ${cityLine}`} align="left" />
              <p className="mt-6 text-[17px] leading-relaxed text-charcoal-700">{area.intro}</p>

              <h2 className="mt-10 font-display text-2xl font-extrabold text-navy-900">
                What to Know About Plumbing in {cityLine}
              </h2>
              <ul className="mt-6 space-y-3">
                {area.context.map((c) => (
                  <li key={c} className="flex items-start gap-3 rounded-xl border border-navy-100 bg-white px-5 py-4 shadow-card">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-aqua-600" />
                    <span className="leading-relaxed text-charcoal-700">{c}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 font-display text-2xl font-extrabold text-navy-900">
                Plumbing Services We Provide in {cityLine}
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/${s.slug}-${area.slug}`}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-navy-100 bg-white px-5 py-4 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-lg"
                    >
                      <span className="font-semibold text-navy-900 group-hover:text-problue-600">
                        {s.name} in {area.name}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-problue-400 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-2">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-2xl bg-navy-900 p-8">
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Call a Plumber in {cityLine}
                  </h3>
                  <p className="mt-3 leading-relaxed text-navy-100">
                    Speak directly with {SITE.name} — describe your plumbing issue and we'll go over the available
                    services and your next steps.
                  </p>
                  <a
                    href={SITE.phoneTel}
                    className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl bg-aqua-500 px-6 text-lg font-bold text-white shadow-card-lg transition-all hover:bg-aqua-600"
                    style={{ paddingBlock: '1.1rem' }}
                  >
                    <Phone className="h-5 w-5" />
                    Call {SITE.phoneDisplay}
                  </a>
                  <ul className="mt-6 space-y-2.5 text-sm text-navy-200">
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-aqua-400" /> Serving {area.name} regularly</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-aqua-400" /> Residential and commercial</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-aqua-400" /> {SITE.rating.value} Google rating</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-navy-100 bg-navy-50 p-7">
                  <h3 className="font-display font-bold text-navy-900">Based in {SITE.baseCity}, AZ</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                    {area.slug === 'glendale-az'
                      ? `${area.name} is our home base — the center of our service operation.`
                      : `Our crews reach ${area.name} from our ${SITE.baseCity} base.`}{' '}
                    <Link to="/service-areas" className="font-semibold text-problue-600 hover:underline">
                      See all service areas
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Nearby areas + main service links */}
      <section className="bg-navy-50 py-16 md:py-20">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8 space-y-12">
          <LinkCardGrid
            title={`We Also Serve These Communities`}
            links={otherAreas.map((a) => ({
              to: `/plumber-${a.slug}`,
              label: `Plumber in ${a.name}, AZ`,
              desc: a.slug === 'glendale-az' ? 'Our home base city' : a.county,
            }))}
          />
          <LinkCardGrid
            title={`Popular Services in ${cityLine}`}
            links={services.slice(0, 4).map((s) => ({
              to: `/${s.slug}-${area.slug}`,
              label: `${s.name} in ${cityLine}`,
              desc: s.tagline,
            }))}
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQs" title={`Plumbing in ${cityLine} — Questions`} />
          <div className="mt-10">
            <FaqList
              faqs={[
                area.faq,
                {
                  q: `What plumbing services are available in ${cityLine}?`,
                  a: `All of our core services are available in ${area.name} — plumbing repair, drain cleaning, water heater repair and installation, leak detection, pipe repair, sewer line repair, toilet repair, and garbage disposal repair.`,
                },
                {
                  q: `How do I schedule plumbing service in ${cityLine}?`,
                  a: `Call ${SITE.phoneDisplay}. We'll discuss your plumbing needs by phone and confirm the next steps directly — no forms, no waiting.`,
                },
              ]}
            />
          </div>
        </div>
      </section>

      <CallBanner />
    </>
  );
}

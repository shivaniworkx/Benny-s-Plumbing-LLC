import { Link, useParams } from 'react-router-dom';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import { PageHero, SectionHeading, CallBanner, FaqList, LinkCardGrid } from '@/components/Sections';
import { SITE } from '@/data/site';
import { services, serviceBySlug } from '@/data/services';
import { areas } from '@/data/areas';
import { Phone, AlertTriangle, ListChecks, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ServicePage({ serviceSlug, areaSlug }: { serviceSlug: string; areaSlug: string }) {
  const service = serviceBySlug(serviceSlug);
  const area = areas.find((a) => a.slug === areaSlug);

  if (!service || !area) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-32 text-center">
        <h1 className="font-display text-3xl font-extrabold text-navy-900">Service not found</h1>
        <p className="mt-4 text-charcoal-600">
          The page you're looking for doesn't exist.{' '}
          <Link to="/services" className="font-semibold text-problue-600 underline">Browse all plumbing services</Link>.
        </p>
      </div>
    );
  }

  const cityLine = `${area.name}, AZ`;
  const h1 = `${service.name} in ${cityLine}`;
  const relatedServices = services.filter((s) => s.slug !== service.slug).slice(0, 4);

  const faqs = [
    ...service.faqs,
    area.faq,
    {
      q: `Do you serve ${area.name}, AZ?`,
      a: `Yes. ${area.name}, AZ is part of our service area — ${area.slug === 'glendale-az' ? `it's our home base` : `we serve it regularly from our ${SITE.baseCity} base`}. Call ${SITE.phoneDisplay} to discuss your needs.`,
    },
  ];

  return (
    <>
      <Seo
        title={`${service.name} in ${cityLine} | ${SITE.name}`}
        description={`${service.name} in ${cityLine} from ${SITE.name}. ${service.tagline} Call ${SITE.phoneDisplay} to speak with our plumbing team.`}
        path={`/${service.slug}-${area.slug}`}
      />
      <JsonLd
        type="service"
        serviceName={h1}
        serviceDescription={service.tagline}
        areaName={cityLine}
        crumbs={[
          { name: 'Services', path: '/services' },
          { name: h1, path: `/${service.slug}-${area.slug}` },
        ]}
      />

      <PageHero
        eyebrow={`${service.name} · ${cityLine}`}
        title={h1}
        description={`${service.tagline} ${SITE.name} serves ${cityLine} and the surrounding ${area.county} communities.`}
        image={service.image}
        imageAlt={service.imageAlt}
        crumbs={[
          { name: 'Services', path: '/services' },
          { name: `${service.name} in ${cityLine}`, path: `/${service.slug}-${area.slug}` },
        ]}
      />

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <SectionHeading eyebrow={`About the Service`} title={`${service.name} in ${cityLine}`} align="left" />
              <p className="mt-6 text-[17px] leading-relaxed text-charcoal-700">{service.about}</p>
              <p className="mt-4 text-[17px] leading-relaxed text-charcoal-700">
                {area.slug === 'glendale-az'
                  ? `As our home base, ${area.name} is where our crews work most — and where our reputation matters most.`
                  : `Our crews serve ${area.name} regularly from our ${SITE.baseCity} base, so you get a team that knows the area.`}{' '}
                {area.context[2] ?? ''} Whether it's a scheduled installation or a problem that can't wait, we approach
                every job the same way: diagnose honestly, quote clearly, and do the work right.
              </p>

              <h2 className="mt-12 font-display text-2xl font-extrabold text-navy-900">
                Common Problems We Solve in {cityLine}
              </h2>
              <ul className="mt-6 space-y-3">
                {service.problems.map((p) => (
                  <li key={p} className="flex items-start gap-3 rounded-xl border border-navy-100 bg-white px-5 py-4 shadow-card">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-aqua-600" />
                    <span className="leading-relaxed text-charcoal-700">{p}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 font-display text-2xl font-extrabold text-navy-900">
                Why {service.name} Matters in {cityLine}
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-charcoal-700">{area.intro}</p>
              <ul className="mt-5 space-y-2.5">
                {area.context.map((ctx) => (
                  <li key={ctx} className="flex items-start gap-3 rounded-xl border border-navy-100 bg-navy-50/60 px-5 py-3.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-problue-600" />
                    <span className="leading-relaxed text-charcoal-700">{ctx}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 font-display text-2xl font-extrabold text-navy-900">How the Process Works</h2>
              <ol className="mt-6 space-y-4">
                {service.process.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-problue-100 font-display font-extrabold text-problue-600">
                      {i + 1}
                    </span>
                    <p className="pt-1.5 leading-relaxed text-charcoal-700">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="lg:col-span-2">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-2xl bg-navy-900 p-8">
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Call About {service.name} in {cityLine}
                  </h3>
                  <p className="mt-3 leading-relaxed text-navy-100">
                    Speak directly with {SITE.name} — describe your issue and we'll discuss the available services and
                    next steps.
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
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-aqua-400" /> Talk to a real plumber</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-aqua-400" /> Honest diagnosis, clear pricing</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-aqua-400" /> {SITE.rating.value} Google rating</li>
                  </ul>
                </div>

                <div className="overflow-hidden rounded-2xl shadow-card">
                  <img src={service.image} alt={service.imageAlt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related services + locations */}
      <section className="bg-navy-50 py-16 md:py-20">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8 space-y-12">
          <LinkCardGrid
            title={`Other Plumbing Services in ${cityLine}`}
            links={relatedServices.map((s) => ({
              to: `/${s.slug}-${area.slug}`,
              label: `${s.name} in ${cityLine}`,
              desc: s.tagline,
            }))}
          />
          <LinkCardGrid
            title={`${service.name} in Nearby Areas`}
            links={areas.slice(0, 6).map((a) => ({
              to: `/${service.slug}-${a.slug}`,
              label: `${service.name} in ${a.name}, AZ`,
              desc: a.slug === 'glendale-az' ? 'Our home base city' : a.county,
            }))}
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQs" title={`${service.name} Questions`} />
          <div className="mt-10">
            <FaqList faqs={faqs} />
          </div>
          <div className="mt-10 text-center">
            <a
              href={SITE.phoneTel}
              className="inline-flex items-center gap-2.5 rounded-xl bg-aqua-500 px-8 py-4 text-base font-bold text-white shadow-card transition-all hover:bg-aqua-600"
            >
              <Phone className="h-5 w-5" />
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <CallBanner />
    </>
  );
}

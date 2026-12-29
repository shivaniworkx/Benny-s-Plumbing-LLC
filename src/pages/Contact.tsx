import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import { PageHero } from '@/components/Sections';
import { Link } from 'react-router-dom';
import { SITE, mapUrl } from '@/data/site';
import { services } from '@/data/services';
import { Phone, MapPin, Globe, Star } from 'lucide-react';

export default function Contact() {
  return (
    <>
      <Seo
        title={`Contact ${SITE.name} | Call ${SITE.phoneDisplay}`}
        description={`Contact ${SITE.name} in ${SITE.baseCity}, AZ by phone at ${SITE.phoneDisplay}. Speak directly with our plumbing team about your needs.`}
        path="/contact"
      />
      <JsonLd type="contact" crumbs={[{ name: 'Contact', path: '/contact' }]} />

      <PageHero
        eyebrow="Contact"
        title="Call Us Directly — We Answer Our Phone"
        description="The fastest way to reach Benny's Plumbing LLC is a phone call. Describe your plumbing issue and we'll go over the available services and next steps with you right away."
        crumbs={[{ name: 'Contact', path: '/contact' }]}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <a
                href={SITE.phoneTel}
                className="group flex items-center gap-5 rounded-2xl border border-navy-100 bg-white p-7 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-lg"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-aqua-500 transition-transform group-hover:scale-105">
                  <Phone className="h-7 w-7 text-white" />
                </span>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-charcoal-500">Call Now</p>
                  <p className="font-display text-2xl font-extrabold text-navy-900 group-hover:text-problue-600">
                    {SITE.phoneDisplay}
                  </p>
                  <p className="mt-1 text-sm text-charcoal-500">Tap to call on mobile</p>
                </div>
              </a>

              <div className="flex items-center gap-5 rounded-2xl border border-navy-100 bg-white p-7 shadow-card">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-problue-100">
                  <MapPin className="h-7 w-7 text-problue-600" />
                </span>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-charcoal-500">Service Location</p>
                  <p className="font-display text-lg font-bold text-navy-900">
                    {SITE.baseCity}, {SITE.baseState}
                  </p>
                  <p className="mt-1 text-sm text-charcoal-500">Serving the {SITE.region}</p>
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block font-semibold text-problue-600 underline-offset-4 hover:underline"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-5 rounded-2xl border border-navy-100 bg-white p-7 shadow-card">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-problue-100">
                  <Globe className="h-7 w-7 text-problue-600" />
                </span>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-charcoal-500">Official Website</p>
                  <a
                    href={SITE.siteUrl}
                    className="font-semibold text-problue-600 underline-offset-4 hover:underline"
                  >
                    bennysplumbingllc.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-5 rounded-2xl border border-navy-100 bg-white p-7 shadow-card">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-aqua-100">
                  <Star className="h-7 w-7 text-aqua-600" />
                </span>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-charcoal-500">Google Rating</p>
                  <p className="font-display text-lg font-bold text-navy-900">
                    {SITE.rating.value} ({SITE.rating.count} reviews)
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-navy-900 p-8 md:p-10">
              <h2 className="font-display text-2xl font-extrabold text-white md:text-3xl">
                What Happens When You Call
              </h2>
              <ol className="mt-7 space-y-6">
                {[
                  'You reach our plumbing team directly — no call center, no forms.',
                  'You describe the plumbing issue and any urgency.',
                  'We discuss the available services that fit your situation.',
                  'We confirm timing, pricing, and next steps — all by phone.',
                ].map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-aqua-500 font-display font-extrabold text-white">
                      {i + 1}
                    </span>
                    <p className="pt-1.5 leading-relaxed text-navy-100">{step}</p>
                  </li>
                ))}
              </ol>
              <a
                href={SITE.phoneTel}
                className="mt-9 flex w-full items-center justify-center gap-3 rounded-xl bg-aqua-500 px-8 py-4.5 text-lg font-bold text-white shadow-card-lg transition-all hover:bg-aqua-600 hover:scale-[1.01]"
                style={{ paddingBlock: '1.15rem' }}
              >
                <Phone className="h-6 w-6" />
                Call {SITE.phoneDisplay}
              </a>
              <p className="mt-5 text-center text-sm text-navy-300">
                Prefer to browse first? Explore our{' '}
                <Link to="/services" className="font-semibold text-aqua-300 underline-offset-4 hover:underline">
                  plumbing services
                </Link>{' '}
                or{' '}
                <Link to="/service-areas" className="font-semibold text-aqua-300 underline-offset-4 hover:underline">
                  service areas
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="mt-14 overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d851774.7718661943!2d-112.30756299999999!3d33.494997049999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2d17b0dd0f917527%3A0xb45545d736616846!2sBenny's%20Plumbing%20LLC!5e0!3m2!1sen!2sin!4v1798471164260!5m2!1sen!2sin"
              className="h-[380px] w-full md:h-[450px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Benny's Plumbing LLC Google Map"
            />
          </div>

          <div className="mt-14 rounded-2xl border border-navy-100 bg-navy-50 p-8">
            <h2 className="font-display text-xl font-bold text-navy-900">Services Available by Phone</h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to={`/${s.slug}-${SITE.baseCity.toLowerCase()}-az`}
                  className="rounded-full border border-navy-200 bg-white px-4 py-2 text-sm font-semibold text-navy-900 shadow-card transition-colors hover:border-aqua-400 hover:text-problue-600"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

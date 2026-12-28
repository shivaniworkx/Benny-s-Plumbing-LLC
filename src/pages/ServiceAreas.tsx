import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import { PageHero, CallBanner } from '@/components/Sections';
import { SITE } from '@/data/site';
import { areas } from '@/data/areas';
import { services } from '@/data/services';
import { MapPin, ArrowRight, Phone } from 'lucide-react';

export default function ServiceAreas() {
  return (
    <>
      <Seo
        title={`Plumbing Service Areas | ${SITE.name} — ${SITE.region}, AZ`}
        description={`${SITE.name} serves ${SITE.baseCity}, Phoenix, Peoria, Surprise, Sun City, Goodyear, Avondale, El Mirage, Youngtown, and Scottsdale, AZ. Call ${SITE.phoneDisplay}.`}
        path="/service-areas"
      />
      <JsonLd type="areas" crumbs={[{ name: 'Service Areas', path: '/service-areas' }]} />

      <PageHero
        eyebrow="Service Areas"
        title={`Proudly Serving the ${SITE.region} of Arizona`}
        description={`Based in ${SITE.baseCity}, ${SITE.name} provides professional plumbing services across ten West Valley and Valley communities.`}
        image="https://images.pexels.com/photos/12142829/pexels-photo-12142829.jpeg?auto=compress&cs=tinysrgb&w=1600"
        imageAlt="Plumbing pipes and fixtures on a residential property"
        crumbs={[{ name: 'Service Areas', path: '/service-areas' }]}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {areas.map((a) => (
              <article
                key={a.slug}
                className="group rounded-2xl border border-navy-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-problue-100">
                    <MapPin className="h-5 w-5 text-problue-600" />
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-bold text-navy-900">
                      {a.name}, {a.county}
                    </h2>
                    {a.slug === 'glendale-az' && (
                      <p className="text-xs font-bold uppercase tracking-wider text-aqua-600">Our Home Base</p>
                    )}
                  </div>
                </div>
                <p className="mt-4 line-clamp-3 text-[15px] leading-relaxed text-charcoal-600">{a.intro}</p>
                <Link
                  to={`/plumber-${a.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-problue-600 hover:text-problue-700"
                >
                  Plumbing Services in {a.name}, AZ
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-navy-50 p-8 md:p-10">
            <h2 className="font-display text-2xl font-extrabold text-navy-900">
              Services Available in Every Area We Cover
            </h2>
            <p className="mt-3 max-w-2xl text-charcoal-600">
              Every community in our service area has access to our full range of plumbing services.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to={`/${s.slug}-${SITE.baseCity.toLowerCase()}-az`}
                  className="rounded-full border border-navy-200 bg-white px-4 py-2 text-sm font-semibold text-navy-900 shadow-card transition-colors hover:border-aqua-400 hover:text-problue-600"
                >
                  {s.name} in {SITE.baseCity}
                </Link>
              ))}
            </div>
            <a
              href={SITE.phoneTel}
              className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-aqua-500 px-8 py-4 text-base font-bold text-white shadow-card transition-all hover:bg-aqua-600"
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

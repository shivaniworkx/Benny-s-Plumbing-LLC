import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import { SITE } from '@/data/site';
import { services } from '@/data/services';
import { areas } from '@/data/areas';
import { Phone, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <Seo title={`Page Not Found | ${SITE.name}`} description="The page you were looking for could not be found." path="/404" noindex />
      <section className="bg-navy-900 py-24 text-center">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <p className="font-display text-7xl font-extrabold text-aqua-400">404</p>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white md:text-4xl">
            This Page Doesn't Exist
          </h1>
          <p className="mt-4 text-lg text-navy-100">
            The page you're looking for may have moved or no longer exists. Call us directly, or use the links below to
            find what you need.
          </p>
          <a
            href={SITE.phoneTel}
            className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-aqua-500 px-8 py-4 text-base font-bold text-white shadow-card-lg transition-all hover:bg-aqua-600"
          >
            <Phone className="h-5 w-5" />
            Call {SITE.phoneDisplay}
          </a>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="font-display text-lg font-bold text-navy-900">Popular Services</h2>
              <ul className="mt-4 space-y-2.5">
                {services.slice(0, 5).map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/${s.slug}-${SITE.baseCity.toLowerCase()}-az`}
                      className="group inline-flex items-center gap-2 font-semibold text-problue-600 hover:text-problue-700"
                    >
                      {s.name} in {SITE.baseCity}
                      <ArrowRight className="h-4 w-4 opacity-0 transition-all group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-navy-900">Service Areas</h2>
              <ul className="mt-4 space-y-2.5">
                {areas.slice(0, 5).map((a) => (
                  <li key={a.slug}>
                    <Link
                      to={`/plumber-${a.slug}`}
                      className="group inline-flex items-center gap-2 font-semibold text-problue-600 hover:text-problue-700"
                    >
                      Plumber in {a.name}, AZ
                      <ArrowRight className="h-4 w-4 opacity-0 transition-all group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

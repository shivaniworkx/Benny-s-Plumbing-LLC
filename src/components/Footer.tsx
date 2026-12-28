import { Link } from 'react-router-dom';
import { SITE, mapUrl } from '@/data/site';
import { services } from '@/data/services';
import { areas } from '@/data/areas';
import { Logo } from '@/components/Header';
import { Phone, MapPin, Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-900 pb-28 pt-16 text-navy-100 lg:pb-16">
      <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-navy-200">
              Professional residential and commercial plumbing services in {SITE.baseCity}, AZ and the {SITE.region}.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-navy-800 px-3 py-1.5 text-sm font-semibold">
              <Star className="h-4 w-4 fill-aqua-400 text-aqua-400" />
              {SITE.rating.value} on Google ({SITE.rating.count} reviews)
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Plumbing Services</h3>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/${s.slug}-glendale-az`} className="text-navy-200 transition-colors hover:text-aqua-300">
                    {s.name} in {SITE.baseCity}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="font-semibold text-aqua-300 transition-colors hover:text-aqua-200">
                  All Plumbing Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Service Areas</h3>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link to={`/plumber-${a.slug}`} className="text-navy-200 transition-colors hover:text-aqua-300">
                    Plumber in {a.name}, AZ
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/service-areas" className="font-semibold text-aqua-300 transition-colors hover:text-aqua-200">
                  All Service Areas
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
            <a href={SITE.phoneTel} className="mt-5 flex items-start gap-3 group">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-aqua-400" />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-navy-300">Phone</span>
                <span className="block font-display text-lg font-bold text-white transition-colors group-hover:text-aqua-300">
                  {SITE.phoneDisplay}
                </span>
              </span>
            </a>
            <p className="mt-4 flex items-start gap-3 text-[15px] text-navy-200">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-aqua-400" />
              <span>
                {SITE.baseCity}, {SITE.baseState} — serving the {SITE.region}
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block font-semibold text-aqua-300 underline-offset-4 hover:underline"
                >
                  View on Google Maps
                </a>
              </span>
            </p>
            <ul className="mt-6 space-y-2.5 text-[15px]">
              <li><Link to="/about" className="text-navy-200 hover:text-aqua-300">About Us</Link></li>
              <li><Link to="/contact" className="text-navy-200 hover:text-aqua-300">Contact</Link></li>
              <li><Link to="/privacy-policy" className="text-navy-200 hover:text-aqua-300">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="text-navy-200 hover:text-aqua-300">Terms and Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-navy-700 pt-8 text-sm text-navy-300">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved. Category: {SITE.category} — Arizona.</p>
        </div>
      </div>
    </footer>
  );
}

import { SITE } from '@/data/site';
import { areas } from '@/data/areas';

interface Crumb {
  name: string;
  path: string;
}

interface JsonLdProps {
  type: 'home' | 'service' | 'location' | 'contact' | 'about' | 'areas' | 'services';
  crumbs?: Crumb[];
  serviceName?: string;
  serviceDescription?: string;
  areaName?: string;
}

const address = {
  '@type': 'PostalAddress',
  addressLocality: 'Glendale',
  addressRegion: 'AZ',
  addressCountry: 'US',
};

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Plumber', 'LocalBusiness'],
    name: SITE.name,
    url: `${SITE.siteUrl}/`,
    telephone: '+16237450912',
    description: `Professional residential and commercial plumbing services in ${SITE.baseCity}, AZ and the ${SITE.region}.`,
    address,
    areaServed: areas.map((a) => ({ '@type': 'City', name: `${a.name}, AZ` })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: SITE.rating.value,
      reviewCount: String(SITE.rating.count),
    },
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: `${SITE.siteUrl}/`,
  };
}

export function serviceJsonLd(name: string, description: string, area: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: name,
    provider: { '@type': 'Plumber', name: SITE.name, telephone: '+16237450912', url: `${SITE.siteUrl}/` },
    areaServed: { '@type': 'City', name: area },
  };
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE.siteUrl}${c.path}`,
    })),
  };
}

export default function JsonLd({ type, crumbs = [], serviceName, serviceDescription, areaName }: JsonLdProps) {
  const allCrumbs: Crumb[] = [{ name: 'Home', path: '/' }, ...crumbs];
  const schemas: object[] = [localBusinessJsonLd(), websiteJsonLd(), breadcrumbJsonLd(allCrumbs)];

  if (type === 'service' && serviceName && serviceDescription) {
    schemas.push(serviceJsonLd(serviceName, serviceDescription, areaName ?? SITE.baseCity + ', AZ'));
  }

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </>
  );
}

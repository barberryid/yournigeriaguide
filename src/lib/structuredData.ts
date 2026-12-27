import { SITE } from '../data/site';

export interface PageInfo {
  title: string;
  description: string;
  url: string;
  image: string;
  breadcrumb?: string;
  faqs?: { q: string; a: string }[];
}

export function structuredData({ title, description, url, image, breadcrumb, faqs }: PageInfo) {
  const page = { '@id': url + '#webpage' };
  const website = { '@id': SITE.siteUrl + '#website' };
  const business = { '@id': SITE.siteUrl + '#business' };
  const guide = { '@id': SITE.siteUrl + '#benjamin' };
  const service = { '@id': SITE.siteUrl + '#guiding' };
  const trail = { '@id': url + '#breadcrumb' };
  const home = url === SITE.siteUrl;
  const lagos = url === SITE.domain + '/lagos-private-guide/';
  const areaServed = [
    { '@type': 'City', name: 'Lagos' },
    { '@type': 'Country', name: 'Nigeria' },
  ];

  // Benjamin meets travellers by arrangement. No public shop address is listed.
  const graph: object[] = [
    {
      ...business, '@type': 'Organization',
      name: SITE.name, url: SITE.siteUrl,
      image: SITE.domain + SITE.ogImage,
      telephone: SITE.phoneE164, areaServed,
      founder: guide,
      contactPoint: {
        '@type': 'ContactPoint', contactType: 'customer service',
        telephone: SITE.phoneE164, availableLanguage: 'English',
        url: SITE.domain + '/contact/',
      },
    },
    {
      ...guide, '@type': 'Person',
      name: SITE.guideFullName, jobTitle: 'Private tour guide',
      url: SITE.siteUrl + '#why-benjamin', worksFor: business,
      workLocation: areaServed[0],
    },
    {
      ...website, '@type': 'WebSite', name: SITE.name,
      url: SITE.siteUrl, publisher: business, inLanguage: 'en',
    },
    {
      ...page, '@type': url === SITE.domain + '/contact/' ? 'ContactPage' : 'WebPage',
      url, name: title, description, image, inLanguage: 'en',
      isPartOf: website, publisher: business,
      breadcrumb: breadcrumb ? trail : undefined,
      about: home || lagos ? service : undefined,
      hasPart: faqs?.length ? { '@id': url + '#faq' } : undefined,
    },
  ];

  if (home || lagos) {
    graph.push({
      ...service, '@type': 'Service', name: 'Private tour guiding in Nigeria',
      provider: guide, areaServed, url: SITE.siteUrl + '#tours',
      offers: {
        '@type': 'Offer', url: SITE.siteUrl + '#pricing',
        price: SITE.dailyRate, priceCurrency: 'USD',
        description: 'One day of guiding. Transport, meals, admission and accommodation cost extra.',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: SITE.dailyRate, priceCurrency: 'USD', unitCode: 'DAY',
        },
      },
    });
  }
  if (breadcrumb) {
    graph.push({
      ...trail, '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.siteUrl },
        { '@type': 'ListItem', position: 2, name: breadcrumb, item: url },
      ],
    });
  }
  if (faqs?.length) {
    graph.push({
      '@id': url + '#faq', '@type': 'FAQPage', isPartOf: page,
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question', name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}

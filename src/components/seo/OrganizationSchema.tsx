import { Helmet } from 'react-helmet-async';

export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'EliteLease',
    url: 'https://elitelease.com',
    logo: 'https://elitelease.com/logo.png',
    description: 'Neem een lease over of plaats je auto. Geen aanbetaling, flexibele voorwaarden en geverifieerde verkopers.',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+31-000-0000000',
      contactType: 'customer service',
      availableLanguage: ['Dutch', 'English']
    },
    sameAs: [
      'https://facebook.com/elitelease',
      'https://twitter.com/elitelease',
      'https://linkedin.com/company/elitelease'
    ]
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}
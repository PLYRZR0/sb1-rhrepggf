import { Helmet } from 'react-helmet-async';

interface SeoSchemaProps {
  type: 'website' | 'organization' | 'product';
  data: Record<string, any>;
}

export function SeoSchema({ type, data }: SeoSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}
import { Helmet } from 'react-helmet-async';
import type { CarListing } from '../../types/cars';

interface ProductSchemaProps {
  car: CarListing;
}

export function ProductSchema({ car }: ProductSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${car.brand} ${car.model} (${car.year})`,
    description: car.description,
    image: car.image,
    offers: {
      '@type': 'Offer',
      price: car.monthlyPrice,
      priceCurrency: 'EUR',
      priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/UsedCondition',
    }
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}
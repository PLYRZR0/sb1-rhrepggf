import { Hero } from '../components/home/Hero';
import { FeaturedCars } from '../components/home/FeaturedCars';
import { Benefits } from '../components/home/Benefits';
import { Testimonials } from '../components/home/Testimonials';
import { Newsletter } from '../components/home/Newsletter';
import { MetaTags } from '../components/seo/MetaTags';

export default function HomePage() {
  return (
    <>
      <MetaTags
        title="Welkom bij EliteLease"
        description="Neem een lease over of plaats je auto. Geen aanbetaling, flexibele voorwaarden en geverifieerde verkopers."
      />
      <Hero />
      <FeaturedCars />
      <Benefits />
      <Testimonials />
      <Newsletter />
    </>
  );
}
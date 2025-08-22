import { Container } from '../ui/Container';
import { TestimonialGrid } from '../testimonials/TestimonialGrid';

export function Testimonials() {
  return (
    <section className="py-16 bg-dark-900/95">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Wat Onze <span className="text-gold-400">Klanten</span> Zeggen
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Ontdek waarom duizenden mensen EliteLease vertrouwen voor hun lease overname
          </p>
        </div>

        <TestimonialGrid minRating={4} maxItems={6} />
      </Container>
    </section>
  );
}
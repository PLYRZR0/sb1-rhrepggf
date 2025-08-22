import { Container } from '../ui/Container';
import { NewsletterForm } from '../newsletter/NewsletterForm';

export function Newsletter() {
  return (
    <section className="py-16 bg-dark-800/50">
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Blijf op de <span className="text-gold-400">Hoogte</span>
          </h2>
          <p className="text-gray-400 mb-8">
            Ontvang de laatste updates over nieuwe auto's, speciale aanbiedingen en tips
            voor het overnemen of overdragen van je lease.
          </p>
          <NewsletterForm className="max-w-md mx-auto" />
        </div>
      </Container>
    </section>
  );
}
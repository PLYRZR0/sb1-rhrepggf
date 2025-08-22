import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[600px] flex items-center">
      <div className="absolute inset-0 z-0">
        <img
          src="/image.png"
          alt="Autobedrijf Brinkers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary-900/90 via-secondary-900/80 to-secondary-900/70" />
      </div>
      <Container className="relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Autobedrijf Brinkers <br />
            <span className="text-primary-900">Sinds 1967</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8">
            Familiebedrijf in Chaam voor gebruikte auto's, nieuwe auto's op bestelling <br />
            en professioneel onderhoud van alle merken.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/browse">
              <Button variant="primary" className="min-w-[160px]">
                Bekijk Voorraad
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary" className="min-w-[160px]">
                Contact Opnemen
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
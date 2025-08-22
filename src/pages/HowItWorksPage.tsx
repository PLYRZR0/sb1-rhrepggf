import { Container } from '../components/ui/Container';
import { ArrowRight, CarFront, FileCheck, MessageCircle, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export function HowItWorksPage() {
  const steps = [
    {
      icon: CarFront,
      title: 'Plaats je Auto',
      description: 'Maak een gedetailleerde advertentie met foto\'s, specificaties en lease voorwaarden.'
    },
    {
      icon: MessageCircle,
      title: 'Contact met Kopers',
      description: 'Ontvang berichten van geïnteresseerde kopers via ons beveiligde berichtensysteem.'
    },
    {
      icon: FileCheck,
      title: 'Rond de Overname Af',
      description: 'Rond de lease overname af met ons begeleide proces en documentatie.'
    },
    {
      icon: Wallet,
      title: 'Begin met Besparen',
      description: 'Draag je lease betalingen over en begin direct met besparen.'
    }
  ];

  return (
    <div className="py-12">
      <Container>
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Hoe <span className="text-gold-400">EliteLease</span> Werkt
          </h1>
          <p className="text-xl text-gray-400">
            Simpele, veilige en duidelijke lease overnames
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="relative bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 p-6 rounded-lg text-center"
              >
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-gold-400/30" />
                  </div>
                )}
                <div className="w-16 h-16 bg-gold-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-gold-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-2xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Klaar om te Beginnen?
            </h2>
            <p className="text-lg text-gray-400 mb-8">
              Sluit je aan bij duizenden tevreden gebruikers die hun autolease hebben overgedragen
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/browse">
                <Button variant="primary" className="min-w-[160px]">
                  Auto's Bekijken
                </Button>
              </Link>
              <Link to="/list-car">
                <Button variant="secondary" className="min-w-[160px]">
                  Auto Adverteren
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default HowItWorksPage;
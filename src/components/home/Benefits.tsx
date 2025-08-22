import { Container } from '../ui/Container';
import { ShieldCheck, Wrench, Users, Award } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: Users,
      title: 'Familiebedrijf sinds 1967',
      description: 'Meer dan 55 jaar ervaring en een begrip in Chaam en omstreken'
    },
    {
      icon: ShieldCheck,
      title: 'BOVAG Garantie',
      description: 'Alle auto\'s vanaf €4500 met grote onderhoudsbeurt, APK en garantie'
    },
    {
      icon: Wrench,
      title: 'Volledige Service',
      description: 'Van verkoop tot onderhoud, APK keuring en schade afhandeling'
    },
    {
      icon: Award,
      title: 'Geen Afleverkosten',
      description: 'Onze prijzen zijn inclusief afleverbeurt en garantie'
    }
  ];

  return (
    <section className="py-16 bg-secondary-800/50">
      <Container>
        <h2 className="text-2xl font-bold text-white text-center mb-12">
          Waarom Kiezen voor <span className="text-primary-900">Autobedrijf Brinkers</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="flex flex-col items-center text-center p-6 bg-secondary-900/90 backdrop-blur-sm rounded-lg border border-primary-500/10"
              >
                <div className="w-12 h-12 bg-primary-400/10 rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-900" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-400">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
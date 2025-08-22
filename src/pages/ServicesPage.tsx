import { Container } from '../components/ui/Container';
import { Wrench, CheckCircle, Car, Shield, Zap, Droplets } from 'lucide-react';
import { MetaTags } from '../components/seo/MetaTags';

export function ServicesPage() {
  const services = [
    {
      icon: Wrench,
      title: 'Onderhoud & Reparatie',
      description: 'Professioneel onderhoud en reparatie van alle automerken',
      features: [
        'Grote en kleine onderhoudsbeurten',
        'Reparatie van alle merken',
        'Storingsdiagnose',
        'Originele en A-merk onderdelen'
      ]
    },
    {
      icon: CheckCircle,
      title: 'APK Keuring',
      description: 'Officiële APK keuring voor benzine en diesel auto\'s',
      features: [
        'APK keuring benzine auto\'s',
        'APK keuring diesel auto\'s',
        'Directe reparatie indien nodig',
        'Advies over veiligheid'
      ]
    },
    {
      icon: Shield,
      title: 'Schade Afhandeling',
      description: 'Complete schade afhandeling met uw verzekering',
      features: [
        'Contact met uw verzekering',
        'Schade taxatie',
        'Professionele reparatie',
        'Vervangend vervoer mogelijk'
      ]
    },
    {
      icon: Zap,
      title: 'Airco Service',
      description: 'Onderhoud en reparatie van uw airconditioning',
      features: [
        'Airco onderhoud',
        'Airco reparatie',
        'Koelmiddel bijvullen',
        'Lekdetectie'
      ]
    },
    {
      icon: Car,
      title: 'Banden Service',
      description: 'Complete bandenservice voor alle seizoenen',
      features: [
        'Banden montage',
        'Balanceren',
        'Seizoen wissel',
        'Bandenopslag mogelijk'
      ]
    },
    {
      icon: Droplets,
      title: 'Ruit Service',
      description: 'Reparatie en vervanging van autoruiten',
      features: [
        'Ruit reparatie',
        'Ruit vervanging',
        'Verzekering afhandeling',
        'Mobiele service mogelijk'
      ]
    }
  ];

  return (
    <Container>
      <MetaTags
        title="Diensten"
        description="Autobedrijf Brinkers biedt onderhoud, reparatie, APK keuring, schade afhandeling en meer voor alle automerken in Chaam."
      />

      <div className="py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Onze <span className="text-primary-900">Diensten</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Autobedrijf Brinkers is uw partner voor alle autodiensten. 
            Van onderhoud tot reparatie, wij zorgen ervoor dat u veilig de weg op kunt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg p-6 hover:border-primary-500/30 transition-all"
              >
                <div className="w-12 h-12 bg-primary-400/10 rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-900" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 text-primary-900 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-2xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Heeft u vragen over onze diensten?
            </h2>
            <p className="text-lg text-gray-400 mb-8">
              Neem contact met ons op voor een vrijblijvende offerte of advies. 
              Wij helpen u graag verder.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href="tel:0614637220"
                className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-primary-900 to-primary-800 text-white font-semibold rounded-md hover:from-accent-900 hover:to-primary-900 transition-colors"
              >
                Bel Direct: 06-14637220
              </a>
              <a 
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-secondary-800/50 text-neutral-50 border border-primary-500/20 hover:border-primary-500/40 backdrop-blur-sm font-semibold rounded-md transition-colors"
              >
                Contact Formulier
              </a>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default ServicesPage;
import { Container } from '../components/ui/Container';
import { Users, Award, MapPin, Clock } from 'lucide-react';
import { MetaTags } from '../components/seo/MetaTags';

export function AboutPage() {
  return (
    <Container>
      <MetaTags
        title="Over Ons"
        description="Autobedrijf Brinkers is een familiebedrijf opgericht in 1967 in Chaam. Meer dan 55 jaar ervaring in autoverkoop en -onderhoud."
      />

      <div className="py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">
              Over <span className="text-primary-900">Autobedrijf Brinkers</span>
            </h1>
            <p className="text-xl text-gray-400">
              Familiebedrijf sinds 1967 - Een begrip in Chaam en omstreken
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <img
                src="https://images.unsplash.com/photo-1486496572940-2bb2341fdbdf?auto=format&fit=crop&w=800&q=80"
                alt="Autobedrijf Brinkers werkplaats"
                className="rounded-lg shadow-lg w-full h-64 object-cover"
              />
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Ons Verhaal</h2>
                <p className="text-gray-300 leading-relaxed">
                  Autobedrijf Brinkers is een familiebedrijf dat is opgericht in 1967. 
                  Ons bedrijf is een begrip in Chaam en omstreken geworden door onze 
                  betrouwbare service en persoonlijke benadering.
                </p>
              </div>
              <div>
                <p className="text-gray-300 leading-relaxed">
                  In 2014 hebben wij onze nieuwe werkplaats in gebruik genomen, waardoor 
                  wij u nog beter van dienst kunnen zijn. Met moderne apparatuur en 
                  ervaren monteurs staan wij klaar voor al uw autowensen.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary-900" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">55+ Jaar</h3>
              <p className="text-gray-400 text-sm">Ervaring sinds 1967</p>
            </div>

            <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6 text-primary-900" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">BOVAG</h3>
              <p className="text-gray-400 text-sm">Erkend garagebedrijf</p>
            </div>

            <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-primary-900" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Chaam</h3>
              <p className="text-gray-400 text-sm">Lokaal & betrouwbaar</p>
            </div>

            <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-primary-900" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">30 Auto's</h3>
              <p className="text-gray-400 text-sm">Constante voorraad</p>
            </div>
          </div>

          <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Wat Wij Bieden</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-primary-900 mb-3">Autoverkoop</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Goede gebruikte auto's</li>
                  <li>• Nieuwe auto's op bestelling</li>
                  <li>• Constante voorraad van ca. 30 auto's</li>
                  <li>• Alle auto's met Nationale Auto Pas</li>
                  <li>• BOVAG garantie vanaf €4500</li>
                  <li>• Geen afleverkosten</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary-900 mb-3">Werkplaats</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Onderhoud van alle merken</li>
                  <li>• APK keuring benzine & diesel</li>
                  <li>• Storingsdiagnose</li>
                  <li>• Airco service</li>
                  <li>• Banden service</li>
                  <li>• Schade afhandeling</li>
                  <li>• Ruit reparatie/vervanging</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Openingstijden</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-primary-900 mb-3">Reguliere Tijden</h3>
                <div className="space-y-2 text-gray-300">
                  <div className="flex justify-between">
                    <span>Maandag - Vrijdag:</span>
                    <span>08:00 - 17:30</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Zaterdag:</span>
                    <span>09:00 - 13:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Zondag:</span>
                    <span>Gesloten</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary-900 mb-3">Contact</h3>
                <div className="space-y-2 text-gray-300">
                  <div>
                    <strong>Telefoon:</strong> 
                    <a href="tel:0614637220" className="text-primary-900 hover:text-primary-700 ml-2">
                      06-14637220
                    </a>
                  </div>
                  <div>
                    <strong>Locatie:</strong> Chaam, Noord-Brabant
                  </div>
                  <div className="text-sm text-gray-400 mt-4">
                    Op andere tijden zijn wij geopend op afspraak
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default AboutPage;
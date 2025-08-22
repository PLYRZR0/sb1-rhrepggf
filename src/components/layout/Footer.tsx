import { Container } from '../ui/Container';
import { Link } from '../ui/Link';

export function Footer() {
  return (
    <footer className="bg-secondary-900 py-12 mt-auto border-t border-primary-500/10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <img 
              src="/logo_Brinkers_header.png" 
              alt="Autobedrijf Brinkers" 
              className="h-8 w-auto mb-4"
            />
            <ul className="mt-4 space-y-2">
              <li>
                <p className="text-gray-400">
                  Familiebedrijf sinds 1967
                </p>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-primary-900">Diensten</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/browse" className="text-gray-400 hover:text-primary-300">
                  Gebruikte Auto's
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-primary-300">
                  Onderhoud & Reparatie
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-primary-300">
                  APK Keuring
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-primary-300">
                  Schade Afhandeling
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-primary-900">Openingstijden</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <p className="text-gray-400">
                  Ma-Vr: 08:00 - 17:30
                </p>
              </li>
              <li>
                <p className="text-gray-400">
                  Zaterdag: 09:00 - 13:00
                </p>
              </li>
              <li>
                <p className="text-gray-400 text-sm">
                  Andere tijden op afspraak
                </p>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-primary-900">Locatie</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <p className="text-gray-400">
                  Chaam, Noord-Brabant
                </p>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-primary-300">
                  Route & Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-primary-500/10 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Autobedrijf Brinkers. Alle rechten voorbehouden.
          </p>
        </div>
      </Container>
    </footer>
  );
}
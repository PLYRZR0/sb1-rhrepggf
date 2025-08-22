import { Link } from 'react-router-dom';
import { Car, Heart, Menu, X } from 'lucide-react';
import { Container } from '../ui/Container';
import { useFavorites } from '../../hooks/useFavorites';
import { useAuth } from '../../lib/auth/hooks';
import { NotificationBell } from '../notifications/NotificationBell';
import { Button } from '../ui/Button';
import { useState } from 'react';

export function Header() {
  const { user, signOut } = useAuth();
  const { favorites, loading } = useFavorites();
  const favoritesCount = favorites?.length || 0;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-dark-900/95 backdrop-blur-sm border-b border-gold-500/10 sticky top-0 z-50">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img 
              src="/logo_Brinkers_header.png" 
              alt="Autobedrijf Brinkers" 
              className="h-12 w-auto"
            />
          </Link>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-gold-400"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <nav className="hidden lg:flex items-center gap-6">
            <Link to="/browse" className="text-gray-300 hover:text-gold-300">
              Voorraad
            </Link>
            <Link to="/services" className="text-gray-300 hover:text-primary-300">
              Diensten
            </Link>
            <Link to="/about" className="text-gray-300 hover:text-primary-300">
              Over Ons
            </Link>
            <Link to="/contact" className="text-gray-300 hover:text-primary-300">
              Contact
            </Link>
            <Link 
              to="/favorites" 
              className="text-gray-300 hover:text-primary-300 relative"
            >
              <Heart className={`w-5 h-5 ${loading ? 'animate-pulse' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-900 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </Link>
            <NotificationBell />
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/dashboard" className="text-gray-300 hover:text-primary-300">
                  Dashboard
                </Link>
                <Link to="/list-car">
                  <Button variant="primary">Auto Adverteren</Button>
                </Link>
                <Button variant="secondary" onClick={signOut}>
                  Uitloggen
                </Button>
              </div>
            ) : (
              <Link to="/auth">
                <Button variant="primary">Inloggen</Button>
              </Link>
            )}
          </nav>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden fixed inset-x-0 top-16 bg-dark-900/95 backdrop-blur-sm border-b border-gold-500/10 transition-all duration-300 ${
            isMenuOpen ? 'block' : 'hidden'
          }`}
        >
          <div className="py-4 space-y-4">
            <Link
              to="/browse"
              className="block px-4 py-2 text-gray-300 hover:text-primary-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Voorraad
            </Link>
            <Link
              to="/services"
              className="block px-4 py-2 text-gray-300 hover:text-primary-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Diensten
            </Link>
            <Link
              to="/about"
              className="block px-4 py-2 text-gray-300 hover:text-primary-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Over Ons
            </Link>
            <Link
              to="/contact"
              className="block px-4 py-2 text-gray-300 hover:text-primary-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              to="/favorites"
              className="block px-4 py-2 text-gray-300 hover:text-primary-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Favorieten {favoritesCount > 0 && <span className="ml-2 text-primary-900">({favoritesCount})</span>}
            </Link>
            <div className="px-4 pt-4 border-t border-primary-500/10">
              {user ? (
                <div className="space-y-2">
                  <Link
                    to="/dashboard"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full"
                  >
                    <Button variant="secondary" className="w-full">
                      Dashboard
                    </Button>
                  </Link>
                  <Link
                    to="/list-car"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full"
                  >
                    <Button variant="primary" className="w-full">
                      Auto Adverteren
                    </Button>
                  </Link>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      signOut();
                      setIsMenuOpen(false);
                    }}
                    className="w-full"
                  >
                    Uitloggen
                  </Button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full"
                >
                  <Button variant="primary" className="w-full">
                    Inloggen
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
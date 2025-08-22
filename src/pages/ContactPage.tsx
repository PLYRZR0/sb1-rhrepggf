import { Container } from '../components/ui/Container';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';
import { MetaTags } from '../components/seo/MetaTags';
import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setError(null);

    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 1000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Container>
      <MetaTags
        title="Contact"
        description="Neem contact op met Autobedrijf Brinkers in Chaam. Telefoon: 06-14637220. Voor autoverkoop, onderhoud en reparatie."
      />

      <div className="py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Contact <span className="text-primary-900">Opnemen</span>
          </h1>
          <p className="text-xl text-gray-400">
            Wij staan klaar om u te helpen met al uw autowensen
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Informatie */}
          <div className="space-y-8">
            <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary-400/10 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary-900" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Telefoon</h3>
                  <a 
                    href="tel:0614637220" 
                    className="text-primary-900 hover:text-primary-700 text-lg font-medium"
                  >
                    06-14637220
                  </a>
                </div>
              </div>
              <p className="text-gray-400">
                Bel ons direct voor vragen, afspraken of een vrijblijvende offerte.
              </p>
            </div>

            <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary-400/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary-900" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Locatie</h3>
                  <p className="text-gray-300">Chaam, Noord-Brabant</p>
                </div>
              </div>
              <p className="text-gray-400">
                Een begrip in Chaam en omstreken sinds 1967.
              </p>
            </div>

            <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary-400/10 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary-900" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Openingstijden</h3>
                </div>
              </div>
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
                <p className="text-sm text-gray-400 mt-2">
                  Op andere tijden zijn wij geopend op afspraak
                </p>
              </div>
            </div>
          </div>

          {/* Contact Formulier */}
          <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-6">
              Stuur ons een bericht
            </h2>

            {status === 'success' && (
              <Alert type="success" className="mb-6">
                Bedankt voor uw bericht! Wij nemen zo spoedig mogelijk contact met u op.
              </Alert>
            )}

            {error && (
              <Alert type="error" className="mb-6">
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Naam *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-secondary-800/50 border border-primary-500/20 rounded-md text-white placeholder-gray-400 focus:border-primary-500 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Telefoon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-secondary-800/50 border border-primary-500/20 rounded-md text-white placeholder-gray-400 focus:border-primary-500 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  E-mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-secondary-800/50 border border-primary-500/20 rounded-md text-white placeholder-gray-400 focus:border-primary-500 focus:ring-primary-500"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Onderwerp *
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-secondary-800/50 border border-primary-500/20 rounded-md text-white focus:border-primary-500 focus:ring-primary-500"
                >
                  <option value="">Selecteer een onderwerp</option>
                  <option value="verkoop">Auto verkoop</option>
                  <option value="onderhoud">Onderhoud & reparatie</option>
                  <option value="apk">APK keuring</option>
                  <option value="schade">Schade afhandeling</option>
                  <option value="offerte">Offerte aanvragen</option>
                  <option value="anders">Anders</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Bericht *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-secondary-800/50 border border-primary-500/20 rounded-md text-white placeholder-gray-400 focus:border-primary-500 focus:ring-primary-500"
                  placeholder="Vertel ons hoe wij u kunnen helpen..."
                />
              </div>

              <Button
                type="submit"
                disabled={status === 'loading'}
                className="w-full"
              >
                {status === 'loading' ? 'Versturen...' : 'Bericht Versturen'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default ContactPage;
import { Container } from '../components/ui/Container';
import { MetaTags } from '../components/seo/MetaTags';
import { Shield } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <Container>
      <MetaTags
        title="Privacy Policy"
        description="Lees meer over hoe wij omgaan met je persoonlijke gegevens en privacy bij EliteLease."
      />

      <div className="py-12">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gold-400/10 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-gold-400" />
            </div>
            <h1 className="text-3xl font-bold text-white">
              Privacy <span className="text-gold-400">Policy</span>
            </h1>
          </div>

          <div className="prose prose-invert prose-gold max-w-none">
            <p className="text-gray-300">
              Laatst bijgewerkt: {new Date().toLocaleDateString()}
            </p>

            <h2>1. Gegevensverzameling</h2>
            <p>
              Wij verzamelen de volgende persoonlijke gegevens:
            </p>
            <ul>
              <li>E-mailadres</li>
              <li>Naam</li>
              <li>Telefoonnummer (optioneel)</li>
              <li>Bedrijfsgegevens (voor zakelijke accounts)</li>
              <li>IP-adres en apparaatgegevens</li>
            </ul>

            <h2>2. Gebruik van Gegevens</h2>
            <p>
              We gebruiken je gegevens voor:
            </p>
            <ul>
              <li>Het faciliteren van lease overnames</li>
              <li>Communicatie tussen gebruikers</li>
              <li>Accountbeveiliging</li>
              <li>Wettelijke verplichtingen</li>
            </ul>

            <h2>3. Gegevensbeveiliging</h2>
            <p>
              We beschermen je gegevens door:
            </p>
            <ul>
              <li>Encryptie van gevoelige data</li>
              <li>Regelmatige security audits</li>
              <li>Toegangscontrole en monitoring</li>
              <li>Two-factor authenticatie</li>
            </ul>

            <h2>4. Je Rechten</h2>
            <p>
              Als gebruiker heb je het recht om:
            </p>
            <ul>
              <li>Je gegevens in te zien</li>
              <li>Je gegevens te corrigeren</li>
              <li>Je gegevens te downloaden</li>
              <li>Je account te verwijderen</li>
              <li>Bezwaar te maken tegen verwerking</li>
            </ul>

            <h2>5. Cookies</h2>
            <p>
              We gebruiken cookies voor:
            </p>
            <ul>
              <li>Essentiële website functionaliteit</li>
              <li>Gebruikerservaring verbetering</li>
              <li>Analyse van websitegebruik</li>
            </ul>

            <h2>6. Contact</h2>
            <p>
              Voor vragen over privacy kun je contact opnemen via:
            </p>
            <ul>
              <li>E-mail: privacy@elitelease.com</li>
              <li>Telefoon: +31 (0)20 123 4567</li>
            </ul>
          </div>
        </div>
      </div>
    </Container>
  );
}
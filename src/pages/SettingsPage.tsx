import { Container } from '../components/ui/Container';
import { SecuritySettings } from '../components/settings/SecuritySettings';
import { PrivacySettings } from '../components/settings/PrivacySettings';
import { SessionsTab } from '../components/settings/SessionsTab';
import { useAuth } from '../lib/auth/hooks';
import { Navigate } from 'react-router-dom';
import { MetaTags } from '../components/seo/MetaTags';

export function SettingsPage() {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <Container>
      <MetaTags
        title="Instellingen"
        description="Beheer je account, beveiliging en privacy-instellingen."
      />
      
      <div className="py-12">
        <h1 className="text-3xl font-bold text-white mb-8">
          Account <span className="text-gold-400">Instellingen</span>
        </h1>

        <div className="space-y-12">
          <SecuritySettings />
          <PrivacySettings />
          <SessionsTab />
        </div>
      </div>
    </Container>
  );
}

// Export as default for lazy loading
export default SettingsPage;
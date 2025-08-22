import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { AuthForm } from '../components/auth/AuthForm';
import { useAuth } from '../lib/auth/hooks';
import { MetaTags } from '../components/seo/MetaTags'; 

export default function AuthPage() {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/browse" replace />;
  }

  return (
    <Container>
      <MetaTags
        title="Inloggen"
        description="Log in op je EliteLease account of maak een nieuw account aan."
      />

      <div className="max-w-md mx-auto py-16">
        <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-8">
          <h1 className="text-2xl font-bold text-white text-center mb-8">
            Inloggen
          </h1>

          <AuthForm mode="signin" onModeChange={() => {}} />
        </div>
      </div>
    </Container>
  );
}
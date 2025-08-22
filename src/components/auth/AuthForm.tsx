import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';
import { FormField } from '../ui/FormField';
import { Alert } from '../ui/Alert';
import { Modal } from '../ui/Modal';
import { useAuth } from '../../lib/auth/hooks';
import { PasswordStrength } from '../security/PasswordStrength';

interface AuthFormProps {
  mode: 'signin' | 'signup';
  onModeChange: (mode: 'signin' | 'signup') => void;
  onSuccess?: () => void;
}

export function AuthForm({ mode, onModeChange, onSuccess }: AuthFormProps) {
  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showRegisterPrompt, setShowRegisterPrompt] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Always show register prompt for signin mode
  const showPrompt = mode === 'signin';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setShowRegisterPrompt(false);
    setLoading(true);

    const trimmedIdentifier = email.trim();
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (mode === 'signup' && !trimmedUsername) {
      setError('Vul een gebruikersnaam in');
      setLoading(false);
      return;
    }

    if (!trimmedIdentifier || !trimmedPassword || (mode === 'signup' && !trimmedUsername)) {
      setError('Vul alle verplichte velden in');
      setLoading(false);
      return;
    }

    if (mode === 'signup' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedIdentifier)) {
      setError('Vul een geldig e-mailadres in');
      setLoading(false);
      return;
    }
    
    try {
      if (mode === 'signin') {
        await signIn(trimmedIdentifier.toLowerCase(), trimmedPassword);
        navigate('/browse'); 
      } else {
        await signUp(trimmedIdentifier.toLowerCase(), trimmedUsername, trimmedPassword);
        setShowSuccessModal(true);
        onSuccess?.();
      } 
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Er is een fout opgetreden';
      if (message.includes('Invalid login credentials')) {
        setError('Ongeldige inloggegevens');
        if (showPrompt) {
          setShowRegisterPrompt(true);
        }
      } else if (message.includes('Email already registered')) {
        setError('Deze gebruikersnaam of dit e-mailadres is al geregistreerd');
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <Alert type="error">
          {error}
        </Alert>
      )}

      {mode === 'signup' && (
        <FormField label="Gebruikersnaam" name="username" required>
          <input
            type="text"
            id="username"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 bg-dark-800/50 border border-gold-500/20 rounded-md text-white placeholder-gray-400 focus:border-gold-500 focus:ring-gold-500"
            placeholder="Gebruikersnaam"
            required
          />
        </FormField>
      )}

      <FormField 
        label={mode === 'signin' ? 'Inlognaam' : 'E-mailadres'} 
        name="email" 
        required
      >
        <input
          type={mode === 'signin' ? 'text' : 'email'}
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 bg-dark-800/50 border border-gold-500/20 rounded-md text-white placeholder-gray-400 focus:border-gold-500 focus:ring-gold-500"
          placeholder={mode === 'signin' ? 'E-mailadres of gebruikersnaam' : 'E-mailadres'}
          required
        />
      </FormField>

      <FormField label="Wachtwoord" name="password" required>
        <input
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 bg-dark-800/50 border border-gold-500/20 rounded-md text-white placeholder-gray-400 focus:border-gold-500 focus:ring-gold-500"
          placeholder="Wachtwoord"
          required
        />
        {mode === 'signup' && <PasswordStrength password={password} />}
      </FormField>

      <Button
        type="submit"
        disabled={loading}
        className="w-full">
        {loading ? (
          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto" />
        ) : mode === 'signin' ? (
          'Inloggen'
        ) : (
          'Account Aanmaken'
        )}
      </Button>

      {/* Account niet gevonden modal */}
      <Modal
        isOpen={showRegisterPrompt}
        onClose={() => setShowRegisterPrompt(false)}
        title="Account niet gevonden">
        <p className="text-gray-300 mb-6">
          We kunnen geen account vinden met deze gegevens. Wil je een nieuw account aanmaken?
        </p>
        <div className="flex justify-end gap-3">
          <Button
            variant="secondary"
            type="button"
            onClick={() => setShowRegisterPrompt(false)}>
            Annuleren
          </Button>
          <Button
            type="button"
            onClick={() => {
              setShowRegisterPrompt(false);
              onModeChange('signup');
            }}>
            Account aanmaken
          </Button>
        </div>
      </Modal>

      {/* Registratie success modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={() => {
          setShowSuccessModal(false);
          onModeChange('signin');
        }}
        title="Account aangemaakt!">
        <p className="text-gray-300 mb-6">
          Je account is succesvol aangemaakt! Je kunt nu inloggen met je gegevens.
        </p>
        <div className="flex justify-end">
          <Button
            type="button"
            onClick={() => {
              setShowSuccessModal(false);
              onModeChange('signin');
            }}>
            Naar inloggen
          </Button>
        </div>
      </Modal>
    </form>
  );
}
import { useState } from 'react';
import { useProfile } from '../../hooks/useProfile';
import { Button } from '../ui/Button';
import { FormField } from '../ui/FormField';
import { Alert } from '../ui/Alert';
import type { Profile } from '../../lib/profile/types';

export function ProfileForm() {
  const { profile, loading, error, updateProfile } = useProfile();
  const [formData, setFormData] = useState<Partial<Profile>>(profile || {});
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    try {
      await updateProfile(formData);
      setSuccess(true);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <Alert type="error">{error}</Alert>}
      {success && <Alert type="success">Profile updated successfully</Alert>}

      <FormField label="Display Name" name="displayName" required>
        <input
          type="text"
          value={formData.displayName || ''}
          onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
          className="w-full px-4 py-2 bg-dark-800/50 border border-gold-500/20 rounded-md text-white"
          required
        />
      </FormField>

      <FormField label="Bio" name="bio">
        <textarea
          value={formData.bio || ''}
          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
          className="w-full px-4 py-2 bg-dark-800/50 border border-gold-500/20 rounded-md text-white"
          rows={4}
        />
      </FormField>

      <FormField label="Contact Email" name="contactEmail" required>
        <input
          type="email"
          value={formData.contactEmail || ''}
          onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
          className="w-full px-4 py-2 bg-dark-800/50 border border-gold-500/20 rounded-md text-white"
          required
        />
      </FormField>

      <FormField label="Contact Phone" name="contactPhone">
        <input
          type="tel"
          value={formData.contactPhone || ''}
          onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
          className="w-full px-4 py-2 bg-dark-800/50 border border-gold-500/20 rounded-md text-white"
        />
      </FormField>

      <Button type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Save Changes'}
      </Button>
    </form>
  );
}
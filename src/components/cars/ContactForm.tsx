import { useState } from 'react';
import { Alert } from '../ui/Alert';
import { Button } from '../ui/Button';
import { FormField } from '../ui/FormField';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { db } from '../../lib/database/storage';

interface ContactFormProps {
  carId: string;
}

export function ContactForm({ carId }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Get car details
      const car = db.findOne('cars', { id: carId });
      if (!car) throw new Error('Car not found');

      // Create ticket
      const ticket = await db.insert('tickets', {
        car_id: carId,
        visitor_name: formData.name,
        visitor_email: formData.email,
        visitor_phone: formData.phone || null,
        message: formData.message,
        session_id: crypto.randomUUID(),
        createdAt: new Date().toISOString()
      });

      if (!ticket) throw new Error('Failed to create ticket');

      // Create chat message
      const message = await db.insert('chat_messages', {
        senderId: 'system',
        receiverId: car.userId,
        carId: carId,
        message: `Nieuwe aanvraag van ${formData.name} (${formData.email}):\n\n${formData.message}`,
        read: false,
        createdAt: new Date().toISOString()
      });

      if (!message) throw new Error('Failed to create message');

      // Create notification
      await db.insert('notifications', {
        userId: car.userId,
        type: 'info',
        title: 'Nieuwe aanvraag ontvangen',
        message: `Je hebt een nieuwe aanvraag ontvangen voor je ${car.brand} ${car.model}`,
        read: false,
        createdAt: new Date().toISOString()
      });

      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (success) {
    return (
      <Alert 
        type="success" 
        title="Bericht Succesvol Verzonden!"
        className="text-center"
      >
        We nemen zo snel mogelijk contact met je op.
      </Alert>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-xl font-semibold text-white">
        Interesse? Neem Contact Op
      </h2>

      {error && (
        <Alert type="error">
          {error}
        </Alert>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-300">
          Naam
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleInputChange}
          className="mt-1 block w-full rounded-md bg-dark-800/50 border border-gold-500/20 px-3 py-2 text-white placeholder-gray-400 focus:border-gold-500 focus:outline-none focus:ring-gold-500"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-300">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleInputChange}
          className="mt-1 block w-full rounded-md bg-dark-800/50 border border-gold-500/20 px-3 py-2 text-white placeholder-gray-400 focus:border-gold-500 focus:outline-none focus:ring-gold-500"
        />
      </div>

      <FormField label="Telefoonnummer (optioneel)" name="phone">
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          className="mt-1 block w-full rounded-md bg-dark-800/50 border border-gold-500/20 px-3 py-2 text-white placeholder-gray-400 focus:border-gold-500 focus:outline-none focus:ring-gold-500"
        />
      </FormField>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-300">
          Bericht
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={formData.message}
          onChange={handleInputChange}
          className="mt-1 block w-full rounded-md bg-dark-800/50 border border-gold-500/20 px-3 py-2 text-white placeholder-gray-400 focus:border-gold-500 focus:outline-none focus:ring-gold-500"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full"
      >
        {loading ? (
          <LoadingSpinner size="sm" />
        ) : (
          'Bericht Versturen'
        )}
      </Button>
    </form>
  );
}
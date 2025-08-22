import { useNavigate } from 'react-router-dom';
import { Upload } from 'lucide-react';
import { Button } from '../ui/Button';
import { FormField } from '../ui/FormField';
import { ImagePreview } from '../ui/ImagePreview';
import { db } from '../../lib/database/storage';
import { useAuth } from '../../lib/auth/hooks';
import { useForm } from '../../hooks/useForm';
import { rules } from '../../utils/validation';

interface FormData {
  brand: string;
  model: string;
  year: string;
  licensePlate: string;
  mileageLimit: string;
  remainingMonths: string;
  monthlyPrice: string;
  description: string;
  image: File | null;
}

const BRANDS = ['Audi', 'BMW', 'Mercedes', 'Volkswagen', 'Other'];

export function ListCarForm() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setValues((prev) => ({ ...prev, image: file }));
  };

  const handleSubmit = async (values: FormData) => {
    try {
      let imageUrl = null;
      
      // Create URL for image if selected
      if (values.image) {
        imageUrl = URL.createObjectURL(values.image);
      }

      // Insert car listing
      const car = await db.insert('cars', {
        userId: user!.id,
        brand: values.brand,
        model: values.model,
        year: parseInt(values.year),
        licensePlate: values.licensePlate,
        mileageLimit: parseInt(values.mileageLimit),
        remainingMonths: parseInt(values.remainingMonths),
        monthlyPrice: parseInt(values.monthlyPrice),
        description: values.description,
        imageUrl: imageUrl,
        listingEndsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        createdAt: new Date().toISOString()
      });

      if (!car) throw new Error('Failed to create car listing');

      navigate('/browse');
    } catch (err) {
      throw err;
    }
  };

  const {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit: onSubmit,
    setValues
  } = useForm<FormData>({
    initialValues: {
      brand: '',
      model: '',
      year: new Date().getFullYear().toString(),
      licensePlate: '',
      mileageLimit: '',
      remainingMonths: '',
      monthlyPrice: '',
      description: '',
      image: null,
    },
    validationRules: {
      brand: [rules.required('Merk is verplicht')],
      model: [rules.required('Model is verplicht')],
      year: [
        rules.required('Bouwjaar is verplicht'),
        rules.number('Voer een geldig jaar in'),
        rules.min(1900, 'Jaar moet na 1900 zijn'),
        rules.max(new Date().getFullYear(), `Jaar moet voor ${new Date().getFullYear() + 1} zijn`)
      ],
      licensePlate: [
        rules.required('Kenteken is verplicht'),
        rules.licensePlate()
      ],
      mileageLimit: [
        rules.required('Kilometerstand is verplicht'),
        rules.number('Voer een geldig aantal kilometers in'),
        rules.min(0, 'Kilometerstand moet positief zijn')
      ],
      remainingMonths: [
        rules.required('Resterende maanden is verplicht'),
        rules.number('Voer een geldig aantal maanden in'),
        rules.min(1, 'Minimaal 1 maand'),
        rules.max(60, 'Maximaal 60 maanden')
      ],
      monthlyPrice: [
        rules.required('Maandprijs is verplicht'),
        rules.number('Voer een geldig bedrag in'),
        rules.min(0, 'Bedrag moet positief zijn')
      ],
      description: [rules.required('Beschrijving is verplicht')]
    },
    onSubmit: handleSubmit
  });

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {errors.submit && (
        <div className="bg-red-900/20 text-red-400 p-4 rounded-lg text-sm border border-red-500/20">
          {errors.submit}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Merk" name="brand" error={errors.brand}>
          <select
            id="brand"
            name="brand"
            required
            value={values.brand}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md bg-dark-800/50 border border-gold-500/20 px-3 py-2 text-white placeholder-gray-400 focus:border-gold-500 focus:outline-none focus:ring-gold-500"
          >
            <option value="" className="bg-dark-900 text-white">Selecteer merk</option>
            {BRANDS.map((brand) => (
              <option key={brand} value={brand} className="bg-dark-900 text-white">
                {brand}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Model" name="model" error={errors.model}>
          <input
            type="text"
            id="model"
            name="model"
            required
            value={values.model}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md bg-dark-800/50 border border-gold-500/20 px-3 py-2 text-white placeholder-gray-400 focus:border-gold-500 focus:outline-none focus:ring-gold-500"
          />
        </FormField>

        <FormField label="Bouwjaar" name="year" error={errors.year}>
          <input
            type="number"
            id="year"
            name="year"
            required
            min="1900"
            max={new Date().getFullYear()}
            value={values.year}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md bg-dark-800/50 border border-gold-500/20 px-3 py-2 text-white placeholder-gray-400 focus:border-gold-500 focus:outline-none focus:ring-gold-500"
          />
        </FormField>

        <FormField label="Kenteken" name="licensePlate" error={errors.licensePlate}>
          <input
            type="text"
            id="licensePlate"
            name="licensePlate"
            required
            value={values.licensePlate}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md bg-dark-800/50 border border-gold-500/20 px-3 py-2 text-white placeholder-gray-400 focus:border-gold-500 focus:outline-none focus:ring-gold-500"
          />
        </FormField>

        <FormField label="Maandelijkse kilometerstand (km)" name="mileageLimit" error={errors.mileageLimit}>
          <input
            type="number"
            id="mileageLimit"
            name="mileageLimit"
            required
            min="0"
            value={values.mileageLimit}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md bg-dark-800/50 border border-gold-500/20 px-3 py-2 text-white placeholder-gray-400 focus:border-gold-500 focus:outline-none focus:ring-gold-500"
          />
        </FormField>

        <FormField label="Resterende maanden" name="remainingMonths" error={errors.remainingMonths}>
          <input
            type="number"
            id="remainingMonths"
            name="remainingMonths"
            required
            min="1"
            max="60"
            value={values.remainingMonths}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md bg-dark-800/50 border border-gold-500/20 px-3 py-2 text-white placeholder-gray-400 focus:border-gold-500 focus:outline-none focus:ring-gold-500"
          />
        </FormField>

        <FormField label="Maandprijs (€)" name="monthlyPrice" error={errors.monthlyPrice}>
          <input
            type="number"
            id="monthlyPrice"
            name="monthlyPrice"
            required
            min="0"
            value={values.monthlyPrice}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md bg-dark-800/50 border border-gold-500/20 px-3 py-2 text-white placeholder-gray-400 focus:border-gold-500 focus:outline-none focus:ring-gold-500"
          />
        </FormField>

        <div className="md:col-span-2">
          <FormField label="Beschrijving" name="description" error={errors.description}>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            value={values.description}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md bg-dark-800/50 border border-gold-500/20 px-3 py-2 text-white placeholder-gray-400 focus:border-gold-500 focus:outline-none focus:ring-gold-500"
          />
          </FormField>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-300">Auto afbeelding</label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gold-500/20 border-dashed rounded-md bg-dark-800/50">
            <div className="space-y-1 text-center">
              {!values.image && (
                <Upload className="mx-auto h-12 w-12 text-gold-400" />
              )}
              <div className="flex text-sm text-gray-600">
                <label
                  htmlFor="image"
                  className="relative cursor-pointer rounded-md font-medium text-gold-400 hover:text-gold-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-gold-500 focus-within:ring-offset-2"
                >
                  <span>Upload een bestand</span>
                  <input
                    id="image"
                    name="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="sr-only"
                  />
                </label>
                <p className="pl-1 text-gray-400">of sleep een bestand</p>
              </div>
              <p className="text-xs text-gray-400">PNG, JPG, GIF tot 10MB</p>
            </div>
          </div>
          <ImagePreview
            file={values.image}
            onRemove={() => setValues((prev) => ({ ...prev, image: null }))}
          />
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="min-w-[150px]"
        >
          {isSubmitting ? (
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            'Auto plaatsen'
          )}
        </Button>
      </div>
    </form>
  );
}
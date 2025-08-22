import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload } from 'lucide-react';
import { Button } from '../ui/Button';
import { FormField } from '../ui/FormField';
import { ImagePreview } from '../ui/ImagePreview';
import { db } from '../../lib/database/storage';
import { useAuth } from '../../lib/auth/hooks';
import { useForm } from '../../hooks/useForm';
import { rules } from '../../utils/validation';
import type { CarListing } from '../../types/cars';

interface EditCarFormProps {
  carId: string;
}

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

export function EditCarForm({ carId }: EditCarFormProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentImageUrl, setCurrentImageUrl] = useState<string | null>(null);

  const {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit: onSubmit,
    setValues,
    setErrors
  } = useForm<FormData>({
    initialValues: {
      brand: '',
      model: '',
      year: '',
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

  useEffect(() => {
    async function fetchCar() {
      try {
        const car = db.findOne('cars', { id: carId });

        if (!car) throw new Error('Car not found');

        setValues({
          brand: car.brand,
          model: car.model,
          year: car.year.toString(),
          licensePlate: car.licensePlate,
          mileageLimit: car.mileageLimit.toString(),
          remainingMonths: car.remainingMonths.toString(),
          monthlyPrice: car.monthlyPrice.toString(),
          description: car.description || '',
          image: null,
        });
        setCurrentImageUrl(car.imageUrl);
      } catch (err) {
        setErrors({ submit: err instanceof Error ? err.message : 'Failed to load car details' });
      }
    }

    fetchCar();
  }, [carId]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setValues((prev) => ({ ...prev, image: file }));
  };

  const handleSubmit = async (values: FormData) => {
    try {
      let imageUrl = null;

      // Upload new image if selected
      imageUrl = values.image ? URL.createObjectURL(values.image) : null;

      // Update car listing
      const updateData: any = {
        brand: values.brand,
        model: values.model,
        year: parseInt(values.year),
        license_plate: values.licensePlate,
        mileage_limit: parseInt(values.mileageLimit),
        remaining_months: parseInt(values.remainingMonths),
        monthly_price: parseInt(values.monthlyPrice),
        description: values.description,
      };

      if (imageUrl) {
        updateData.image_url = imageUrl;
      }

      const updated = db.update('cars', carId, {
        brand: values.brand,
        model: values.model,
        year: parseInt(values.year),
        licensePlate: values.licensePlate,
        mileageLimit: parseInt(values.mileageLimit),
        remainingMonths: parseInt(values.remainingMonths),
        monthlyPrice: parseInt(values.monthlyPrice),
        description: values.description,
        imageUrl: imageUrl || currentImageUrl,
        updatedAt: new Date().toISOString()
      });

      if (!updated) throw new Error('Failed to update car');

      navigate('/dashboard');
    } catch (err) {
      throw err;
    }
  };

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
          <label className="block text-sm font-medium text-gray-300">Nieuwe auto afbeelding (Optioneel)</label>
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
            currentUrl={currentImageUrl}
            onRemove={() => setValues((prev) => ({ ...prev, image: null }))}
          />
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="primary"
          onClick={() => navigate('/dashboard')}
        >
          Annuleren
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="min-w-[150px]"
        >
          {isSubmitting ? (
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            'Wijzigingen opslaan'
          )}
        </Button>
      </div>
    </form>
  );
}
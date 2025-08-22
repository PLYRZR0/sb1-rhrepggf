import { useTestimonials } from '../../hooks/useTestimonials';
import { TestimonialCard } from './TestimonialCard';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { Carousel } from '../ui/Carousel';

interface TestimonialGridProps {
  minRating?: number;
  maxItems?: number;
}

export function TestimonialGrid({ minRating, maxItems }: TestimonialGridProps) {
  const { testimonials, loading, error } = useTestimonials({ minRating, maxItems });

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-400">
        {error}
      </div>
    );
  }

  return (
    <Carousel className="px-8">
      {testimonials.map((testimonial) => (
        <TestimonialCard key={testimonial.id} testimonial={testimonial} />
      ))}
    </Carousel>
  );
}
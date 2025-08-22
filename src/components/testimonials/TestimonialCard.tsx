import { Star } from 'lucide-react';
import type { Testimonial } from '../../types/testimonials';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6">
      <div className="flex gap-4 mb-4">
        {testimonial.avatarUrl ? (
          <img
            src={testimonial.avatarUrl}
            alt={testimonial.authorName}
            className="w-12 h-12 rounded-full object-cover"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gold-400/10 flex items-center justify-center">
            <span className="text-gold-400 text-lg font-semibold">
              {testimonial.authorName[0]}
            </span>
          </div>
        )}
        <div>
          <h3 className="font-semibold text-white">{testimonial.authorName}</h3>
          {testimonial.authorTitle && (
            <p className="text-sm text-gray-400">{testimonial.authorTitle}</p>
          )}
        </div>
      </div>

      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < testimonial.rating
                ? 'text-gold-400 fill-current'
                : 'text-gray-600'
            }`}
          />
        ))}
      </div>

      <p className="text-gray-300">{testimonial.content}</p>
    </div>
  );
}
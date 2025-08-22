export interface Testimonial {
  id: string;
  authorName: string;
  authorTitle?: string;
  content: string;
  rating: number;
  avatarUrl?: string;
  createdAt: string;
}

export interface TestimonialFilters {
  minRating?: number;
  maxItems?: number;
}
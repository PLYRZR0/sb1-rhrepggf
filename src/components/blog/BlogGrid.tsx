import { Book } from 'lucide-react';
import { Link } from '../ui/Link';
import { LoadingState } from '../ui/LoadingState';
import { ErrorState } from '../ui/ErrorState';
import { EmptyState } from '../ui/EmptyState';
import { LazyImage } from '../ui/LazyImage';
import type { BlogPost } from '../../types/blog';

interface BlogGridProps {
  posts: BlogPost[];
  loading: boolean;
  error: string | null;
}

export function BlogGrid({ posts, loading, error }: BlogGridProps) {
  if (loading) {
    return <LoadingState message="Blog posts laden..." />;
  }

  if (error) {
    return (
      <ErrorState
        title="Blog posts konden niet worden geladen"
        message={error}
      />
    );
  }

  if (posts.length === 0) {
    return (
      <EmptyState
        icon={Book}
        title="Geen blog posts gevonden"
        message="Er zijn momenteel geen blog posts beschikbaar."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {posts.map((post) => (
        <Link
          key={post.id}
          to={`/blog/${post.slug}`}
          className="group bg-dark-900/50 backdrop-blur-sm rounded-lg border border-gold-500/10 overflow-hidden hover:border-gold-500/30 transition-all"
        >
          <div className="aspect-[16/9] relative overflow-hidden">
            <LazyImage
              src={post.image}
              alt={post.title}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          
          <div className="p-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm text-gold-400">{post.category}</span>
              <span className="text-sm text-gray-400">•</span>
              <span className="text-sm text-gray-400">{post.readTime} min leestijd</span>
            </div>
            
            <h2 className="text-xl font-semibold text-white mb-2 group-hover:text-gold-400 transition-colors">
              {post.title}
            </h2>
            
            <p className="text-gray-400 mb-4 line-clamp-2">
              {post.excerpt}
            </p>
            
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-8 h-8 rounded-full"
              />
              <div>
                <p className="text-sm font-medium text-white">
                  {post.author.name}
                </p>
                <p className="text-sm text-gray-400">
                  {new Date(post.publishedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
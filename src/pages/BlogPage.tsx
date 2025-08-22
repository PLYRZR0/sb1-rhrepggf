import { useState } from 'react';
import { Container } from '../components/ui/Container';
import { BlogGrid } from '../components/blog/BlogGrid';
import { BlogSidebar } from '../components/blog/BlogSidebar';
import { MetaTags } from '../components/seo/MetaTags';
import { useBlogPosts } from '../hooks/useBlogPosts';
import type { BlogPost } from '../types/blog';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const { posts, loading, error } = useBlogPosts(selectedCategory, selectedTags);

  return (
    <Container>
      <MetaTags
        title="Blog"
        description="Lees de laatste updates, tips en nieuws over lease overnames en de auto-industrie."
      />
      
      <div className="py-12">
        <h1 className="text-3xl font-bold text-white mb-8">
          EliteLease <span className="text-gold-400">Blog</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <BlogGrid posts={posts} loading={loading} error={error} />
          </div>
          
          <div className="lg:col-span-1">
            <BlogSidebar
              selectedCategory={selectedCategory}
              selectedTags={selectedTags}
              onCategoryChange={setSelectedCategory}
              onTagsChange={setSelectedTags}
            />
          </div>
        </div>
      </div>
    </Container>
  );
}
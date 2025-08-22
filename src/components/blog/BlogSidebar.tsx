import { useBlogCategories } from '../../hooks/useBlogCategories';
import { useBlogTags } from '../../hooks/useBlogTags';

interface BlogSidebarProps {
  selectedCategory: string;
  selectedTags: string[];
  onCategoryChange: (category: string) => void;
  onTagsChange: (tags: string[]) => void;
}

export function BlogSidebar({
  selectedCategory,
  selectedTags,
  onCategoryChange,
  onTagsChange
}: BlogSidebarProps) {
  const { categories } = useBlogCategories();
  const { tags } = useBlogTags();

  return (
    <div className="space-y-8">
      {/* Categories */}
      <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Categorieën</h2>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id === selectedCategory ? '' : category.id)}
              className={`block w-full text-left px-3 py-2 rounded-md transition-colors ${
                category.id === selectedCategory
                  ? 'bg-gold-400/10 text-gold-400'
                  : 'text-gray-400 hover:text-gold-400 hover:bg-gold-400/5'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Tags</h2>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                if (selectedTags.includes(tag)) {
                  onTagsChange(selectedTags.filter((t) => t !== tag));
                } else {
                  onTagsChange([...selectedTags, tag]);
                }
              }}
              className={`px-3 py-1 rounded-full text-sm transition-colors ${
                selectedTags.includes(tag)
                  ? 'bg-gold-400/10 text-gold-400 border border-gold-400'
                  : 'bg-dark-800/50 text-gray-400 border border-gold-500/10 hover:border-gold-500/30'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
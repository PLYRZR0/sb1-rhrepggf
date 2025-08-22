interface ImagePreviewProps {
  file: File | null;
  currentUrl?: string;
  onRemove?: () => void;
}

export function ImagePreview({ file, currentUrl, onRemove }: ImagePreviewProps) {
  if (!file && !currentUrl) return null;

  const imageUrl = file ? URL.createObjectURL(file) : currentUrl;

  return (
    <div className="relative">
      <img
        src={imageUrl}
        alt="Preview"
        className="mt-2 rounded-lg max-h-48 object-cover border border-gold-500/10"
      />
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="absolute top-2 right-2 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-full p-1 hover:from-red-500 hover:to-red-400 shadow-lg"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
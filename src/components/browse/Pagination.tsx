interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1 rounded border border-gold-500/20 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-gold-500/40"
      >
        Vorige
      </button>
      
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-1 rounded border ${
            currentPage === page
              ? 'bg-gold-500 text-white border-gold-500'
              : 'border-gold-500/20 text-white hover:border-gold-500/40'
          }`}
        >
          {page}
        </button>
      ))}
      
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1 rounded border border-gold-500/20 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-gold-500/40"
      >
        Volgende
      </button>
    </div>
  );
}
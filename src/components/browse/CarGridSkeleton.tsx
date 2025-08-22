export function CarGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="bg-dark-800/50 backdrop-blur-sm rounded-lg border border-gold-500/10 overflow-hidden animate-pulse"
        >
          <div className="aspect-[16/9] relative bg-dark-700/50" />
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-5 h-5 rounded-full bg-dark-700/50" />
              <div className="h-4 w-32 bg-dark-700/50 rounded" />
            </div>
            <div className="flex justify-between items-center">
              <div>
                <div className="h-3 w-20 bg-dark-700/50 rounded mb-2" />
                <div className="h-5 w-24 bg-dark-700/50 rounded" />
              </div>
              <div className="text-right">
                <div className="h-3 w-16 bg-dark-700/50 rounded mb-2" />
                <div className="h-5 w-20 bg-dark-700/50 rounded" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
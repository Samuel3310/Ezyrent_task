const LoadingState = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <div
          key={i}
          className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100"
        >
          <div className="h-56 bg-slate-200 animate-pulse relative">
            <div className="absolute top-4 left-4 w-16 h-6 bg-slate-300 rounded-full"></div>
          </div>
          <div className="p-5 space-y-4">
            <div className="space-y-2">
              <div className="h-6 w-3/4 bg-slate-200 rounded animate-pulse"></div>
              <div className="h-4 w-1/2 bg-slate-200 rounded animate-pulse"></div>
            </div>

            <div className="flex gap-4 py-3 border-y border-slate-100">
              <div className="h-4 w-12 bg-slate-200 rounded animate-pulse"></div>
              <div className="h-4 w-12 bg-slate-200 rounded animate-pulse"></div>
              <div className="h-4 w-12 bg-slate-200 rounded animate-pulse"></div>
            </div>

            <div className="flex justify-between items-center">
              <div className="h-8 w-24 bg-slate-200 rounded animate-pulse"></div>
              <div className="h-9 w-24 bg-slate-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingState;

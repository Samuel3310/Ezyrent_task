import { LuSearchX } from "react-icons/lu";

interface EmptyStateProps {
  onClear: () => void;
}

const EmptyState = ({ onClear }: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6 ring-8 ring-slate-50">
        <LuSearchX className="w-10 h-10 text-slate-400" />
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">
        No Properties Found
      </h3>
      <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">
        We couldn't find any properties matching your current filters. Try
        adjusting your search criteria.
      </p>
      <button
        className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 font-semibold rounded-lg shadow-sm hover:bg-slate-50 hover:text-primary-600 hover:border-primary-200 transition-all duration-200"
        onClick={onClear}
      >
        Clear All Filters
      </button>
    </div>
  );
};

export default EmptyState;

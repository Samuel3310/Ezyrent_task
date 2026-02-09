import { FaHome } from "react-icons/fa";

const FullPageLoader = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-50/80 backdrop-blur-sm">
      <div className="relative flex flex-col items-center">
        {/* Animated Icon */}
        <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-xl mb-8 animate-bounce">
          <FaHome className="w-10 h-10 text-primary-600" />
        </div>

        {/* Loading Indicator */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-slate-200 border-t-primary-600 rounded-full animate-spin"></div>
          <h3 className="text-lg font-bold text-slate-700 animate-pulse">
            Loading Property Details...
          </h3>
        </div>
      </div>
    </div>
  );
};

export default FullPageLoader;

import {
  LuX,
  LuMapPin,
  LuBedDouble,
  LuBath,
  LuMaximize,
  LuCheck,
} from "react-icons/lu";
import type { PropertyModalProps } from "../../types/properties";

const PropertyModal = ({ property, onClose }: PropertyModalProps) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden flex flex-col shadow-2xl animate-[slideUp_0.3s_ease]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full text-slate-800 hover:rotate-90 hover:bg-white transition-all duration-300 shadow-md"
          onClick={onClose}
        >
          <LuX className="w-5 h-5" />
        </button>

        <div className="relative h-72 sm:h-80 shrink-0">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 flex gap-2">
            <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-primary-600 text-xs font-bold uppercase rounded-full shadow-sm">
              {property.type}
            </span>
            <span
              className={`px-3 py-1 text-xs font-bold uppercase rounded-full shadow-sm text-white ${
                property.available ? "bg-emerald-500/90" : "bg-red-500/90"
              }`}
            >
              {property.available ? "Available Now" : "Currently Rented"}
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                {property.title}
              </h2>
              <p className="flex items-center gap-1.5 text-slate-500 text-sm sm:text-base">
                <LuMapPin className="w-5 h-5" />
                {property.location}, {property.city}
              </p>
            </div>

            <div className="flex items-baseline gap-1 bg-primary-50 px-4 py-2 rounded-xl">
              <span className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary-600 to-primary-800">
                ₦{property.price.toLocaleString()}
              </span>
              <span className="text-slate-500 font-medium">/year</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-xl text-center hover:bg-white hover:shadow-md transition-all border border-slate-100">
              <LuBedDouble className="w-6 h-6 text-primary-500 mb-2" />
              <span className="text-xl font-bold text-slate-800">
                {property.bedrooms === 0 ? "Studio" : property.bedrooms}
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                {property.bedrooms === 0 ? "" : "Bedrooms"}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-xl text-center hover:bg-white hover:shadow-md transition-all border border-slate-100">
              <LuBath className="w-6 h-6 text-primary-500 mb-2" />
              <span className="text-xl font-bold text-slate-800">
                {property.bathrooms}
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                Bathrooms
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-xl text-center hover:bg-white hover:shadow-md transition-all border border-slate-100">
              <LuMaximize className="w-6 h-6 text-primary-500 mb-2" />
              <span className="text-xl font-bold text-slate-800">
                {property.area}
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                Sq Ft
              </span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-900 mb-3">
              About this property
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {property.description}
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-900 mb-3">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {property.amenities.map((amenity, index) => (
                <span
                  key={index}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-primary-50 text-primary-700 text-sm font-medium rounded-full border border-primary-100"
                >
                  <LuCheck className="w-3.5 h-3.5 text-primary-500" />
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[2fr_1fr] gap-4 pt-6 border-t border-slate-100">
            <button
              className="px-6 py-3.5 bg-linear-to-r from-primary-600 to-primary-700 text-white font-bold rounded-xl shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-0.5"
              disabled={!property.available}
            >
              {property.available ? "Schedule a Tour" : "Not Available"}
            </button>
            <button className="px-6 py-3.5 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors">
              Contact Landlord
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyModal;

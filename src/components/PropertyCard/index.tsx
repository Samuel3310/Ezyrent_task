import { LuMapPin, LuBedDouble, LuBath, LuMaximize } from "react-icons/lu";
import type { PropertyCardProps } from "../../types/properties";

const PropertyCard = ({ property, onClick }: PropertyCardProps) => {
  return (
    <div
      className="card card-hover h-full group"
      onClick={() => onClick(property)}
    >
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 badge badge-glass">
          {property.type}
        </div>
        {!property.available && (
          <div className="absolute top-4 right-4 badge badge-danger">
            Unavailable
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight line-clamp-1 group-hover:text-primary-600 transition-colors">
            {property.title}
          </h3>
          <p className="flex items-center gap-1.5 text-slate-500 text-sm">
            <LuMapPin className="icon-sm shrink-0" />
            <span className="truncate">{property.city}</span>
          </p>
        </div>

        <div className="flex gap-4 py-3 border-y border-slate-100 mb-4">
          <div className="flex items-center gap-1.5 text-slate-600 text-sm">
            <LuBedDouble className="icon-sm stroke-slate-400" />
            <span>
              {property.bedrooms === 0 ? "Studio" : `${property.bedrooms} Bed`}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600 text-sm">
            <LuBath className="icon-sm stroke-slate-400" />
            <span>{property.bathrooms} Bath</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600 text-sm">
            <LuMaximize className="icon-sm stroke-slate-400" />
            <span>{property.area} sqft</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-primary-600">
              ₦{property.price.toLocaleString()}
            </span>
            <span className="text-sm text-slate-400 font-medium">/year</span>
          </div>
          <button className="btn btn-accent px-4 py-2 text-sm font-semibold rounded-lg">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;

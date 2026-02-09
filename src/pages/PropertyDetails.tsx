import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { type Property } from "../types/properties";
import { properties } from "../data/properties";
import FullPageLoader from "../components/FullPageLoader";
import {
  LuArrowLeft,
  LuMapPin,
  LuBedDouble,
  LuBath,
  LuMaximize,
  LuCheck,
  LuShieldCheck,
  LuChevronLeft,
  LuChevronRight,
  LuImage,
} from "react-icons/lu";

const PropertyDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    // API fetch delay
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      if (id) {
        const found = properties.find((p) => p.id === parseInt(id));
        setProperty(found || null);
        setActiveImageIndex(0);
      }
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  const nextImage = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (!property) return;
    const imagesCount = property.images ? property.images.length : 1;
    setActiveImageIndex((prev) => (prev + 1) % imagesCount);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (!property) return;
    const imagesCount = property.images ? property.images.length : 1;
    setActiveImageIndex((prev) => (prev - 1 + imagesCount) % imagesCount);
  };

  if (loading) {
    return <FullPageLoader />;
  }

  if (!property) {
    return (
      <div className="section-container text-center py-24">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <LuImage className="w-10 h-10 text-slate-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          Property not found
        </h2>
        <p className="text-slate-500 mb-8">
          The property you are looking for does not exist or has been removed.
        </p>
        <Link to="/" className="btn btn-primary px-6 py-3">
          Back to Listings
        </Link>
      </div>
    );
  }

  const currentImage =
    property.images && property.images.length > 0
      ? property.images[activeImageIndex]
      : property.image;

  return (
    <div className="section-container py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 font-medium mb-6 transition-colors group"
      >
        <LuArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Back to Listings
      </Link>

      {/* Image Carousel */}
      <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-xl mb-10 group bg-slate-100">
        <img
          src={currentImage}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>

        {/* Navigation Buttons */}
        {property.images && property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 flex items-center justify-center text-white transition-all transform hover:scale-110 active:scale-95"
            >
              <LuChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 flex items-center justify-center text-white transition-all transform hover:scale-110 active:scale-95"
            >
              <LuChevronRight className="w-6 h-6" />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {property.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveImageIndex(idx);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === activeImageIndex
                      ? "bg-white w-6"
                      : "bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Badges */}
        <div className="absolute top-6 left-6 flex gap-3 pointer-events-none">
          <span className="badge badge-glass px-4 py-1.5 text-sm">
            {property.type}
          </span>
          <span
            className={`badge px-4 py-1.5 text-sm ${property.available ? "badge-success" : "badge-danger"}`}
          >
            {property.available ? "Available Now" : "Currently Rented"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12">
        <div className="space-y-8">
          <div className="space-y-4 border-b border-slate-100 pb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
              {property.title}
            </h1>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="flex items-center gap-2 text-lg text-slate-500">
                <LuMapPin className="icon-md text-slate-400" />
                {property.location}, {property.city}
              </p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl price-highlight">
                  ₦{property.price.toLocaleString()}
                </span>
                <span className="text-slate-400 font-medium">/year</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="card flex flex-col items-center justify-center p-6 bg-slate-50 group transition-all hover:bg-white hover:shadow-md hover:border-primary-100">
              <LuBedDouble className="w-8 h-8 text-slate-400 group-hover:text-primary-500 transition-colors mb-3" />
              <span className="text-2xl font-bold text-slate-800">
                {property.bedrooms === 0 ? "Studio" : property.bedrooms}
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">
                {property.bedrooms === 0 ? "" : "Bedrooms"}
              </span>
            </div>
            <div className="card flex flex-col items-center justify-center p-6 bg-slate-50 group transition-all hover:bg-white hover:shadow-md hover:border-primary-100">
              <LuBath className="w-8 h-8 text-slate-400 group-hover:text-primary-500 transition-colors mb-3" />
              <span className="text-2xl font-bold text-slate-800">
                {property.bathrooms}
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">
                Bathrooms
              </span>
            </div>
            <div className="card flex flex-col items-center justify-center p-6 bg-slate-50 group transition-all hover:bg-white hover:shadow-md hover:border-primary-100">
              <LuMaximize className="w-8 h-8 text-slate-400 group-hover:text-primary-500 transition-colors mb-3" />
              <span className="text-2xl font-bold text-slate-800">
                {property.area}
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">
                Sq Ft
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900">
              About this property
            </h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              {property.description}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900">Amenities</h3>
            <div className="flex flex-wrap gap-3">
              {property.amenities.map((amenity, index) => (
                <span
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-full shadow-sm hover:border-primary-200 hover:text-primary-700 transition-colors"
                >
                  <LuCheck className="icon-sm text-emerald-500" />
                  {amenity}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:sticky lg:top-24 h-fit space-y-6">
          <div className="card p-6 shadow-lg border-t-4 border-t-primary-500">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              Interested in this property?
            </h3>
            <div className="space-y-3">
              <button
                className="w-full btn btn-primary py-3.5 text-lg"
                disabled={!property.available}
              >
                {property.available ? "Schedule a Tour" : "Not Available"}
              </button>
              <button className="w-full btn btn-secondary py-3.5 text-lg font-bold">
                Contact Agent
              </button>
            </div>
            <p className="text-xs text-center text-slate-400 mt-4">
              By contacting, you agree to our Terms of Service.
            </p>
          </div>

          <div className="card bg-slate-50 p-6">
            <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
              <LuShieldCheck className="icon-md text-emerald-500" />
              Safety Tips
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 pl-1">
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                Do not pay inspection fees before seeing the property.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                Confirm the agent's identity.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                Pay into a corporate account if possible.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;

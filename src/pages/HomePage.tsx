import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { properties } from "../data/properties";
import PropertyCard from "../components/PropertyCard";
import PropertyModal from "../components/PropertyModal";
import FilterBar from "../components/FilterBar";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import type { Property } from "../types/properties";

// Calculate min and max prices from properties
const minPrice = Math.min(...properties.map((p) => p.price));
const maxPrice = Math.max(...properties.map((p) => p.price));

const HomePage = () => {
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"none" | "asc" | "desc">("none");
  const [priceRange, setPriceRange] = useState<[number, number]>([
    minPrice,
    maxPrice,
  ]);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Get unique cities for filter
  const cities = useMemo(() => {
    return [...new Set(properties.map((p) => p.city))].sort();
  }, []);

  // Filter and sort properties
  const filteredProperties = useMemo(() => {
    let result = [...properties];

    // Filter by city
    if (selectedCity) {
      result = result.filter((p) => p.city === selectedCity);
    }

    // Filter by price range
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1],
    );

    // Sort by price
    if (sortOrder === "asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "desc") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCity, sortOrder, priceRange]);

  const handleClearFilters = () => {
    setSelectedCity("");
    setSortOrder("none");
    setPriceRange([minPrice, maxPrice]);
  };

  const handleCloseModal = () => {
    setSelectedProperty(null);
    document.body.style.overflow = "auto";
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-6 sm:py-32">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-black leading-tight mb-6 tracking-tight drop-shadow-sm">
            Find Your Perfect{" "}
            <span className="block text-transparent bg-clip-text bg-linear-to-r from-blue-500-300 to-blue-800">
              Rental Home
            </span>{" "}
            in Nigeria
          </h1>
          <p className="text-lg sm:text-xl text-black/90 max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
            Discover premium rental properties in top locations like Lagos,
            Abuja, and Port Harcourt.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="section-container">
        <FilterBar
          cities={cities}
          selectedCity={selectedCity}
          sortOrder={sortOrder}
          priceRange={priceRange}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onCityChange={setSelectedCity}
          onSortChange={setSortOrder}
          onPriceRangeChange={setPriceRange}
          totalProperties={properties.length}
          filteredCount={filteredProperties.length}
        />

        {isLoading ? (
          <LoadingState />
        ) : filteredProperties.length === 0 ? (
          <EmptyState onClear={handleClearFilters} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <Link
                to={`/property/${property.id}`}
                key={property.id}
                className="block group"
              >
                <PropertyCard
                  property={property}
                  onClick={() => {}} // Pass empty function since we are using Link
                />
              </Link>
            ))}
          </div>
        )}
      </main>

      {/* Property Modal - Keeping it for now but the card click will navigate */}
      {selectedProperty && (
        <PropertyModal property={selectedProperty} onClose={handleCloseModal} />
      )}
    </>
  );
};

export default HomePage;

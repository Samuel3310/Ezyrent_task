import type { FilterBarProps } from "../../types/filter";
import {
  LuMapPin,
  LuSlidersHorizontal,
  LuArrowUpDown,
  LuChevronDown,
  LuX,
} from "react-icons/lu";

const FilterBar = ({
  cities,
  selectedCity,
  sortOrder,
  priceRange,
  minPrice,
  maxPrice,
  onCityChange,
  onSortChange,
  onPriceRangeChange,
  totalProperties,
  filteredCount,
}: FilterBarProps) => {
  const hasActiveFilters =
    selectedCity ||
    sortOrder !== "none" ||
    priceRange[0] > minPrice ||
    priceRange[1] < maxPrice;

  const handleMinChange = (value: number) => {
    const newMin = Math.min(value, priceRange[1] - 100);
    onPriceRangeChange([newMin, priceRange[1]]);
  };

  const handleMaxChange = (value: number) => {
    const newMax = Math.max(value, priceRange[0] + 100);
    onPriceRangeChange([priceRange[0], newMax]);
  };

  // Calculate positions for the range track fill
  const minPercent = ((priceRange[0] - minPrice) / (maxPrice - minPrice)) * 100;
  const maxPercent = ((priceRange[1] - minPrice) / (maxPrice - minPrice)) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-8 flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex-1">
        <h2 className="text-lg font-bold text-slate-800">
          {filteredCount === totalProperties
            ? `${totalProperties} Properties Available`
            : `Showing ${filteredCount} of ${totalProperties} Properties`}
        </h2>
      </div>

      <div className="flex flex-col w-full lg:w-auto sm:flex-row gap-6 items-start lg:items-end">
        <div className="flex flex-col w-full sm:w-auto">
          <label htmlFor="city-filter" className="label-text">
            <LuMapPin className="icon-sm" />
            Location
          </label>
          <div className="relative">
            <select
              id="city-filter"
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              className="select-field w-full sm:w-48 pr-10"
            >
              <option value="">All Cities</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <LuChevronDown className="icon-sm text-slate-500" />
            </div>
          </div>
        </div>

        <div className="flex flex-col w-full sm:w-auto min-w-[240px]">
          <label className="label-text">
            <LuSlidersHorizontal className="icon-sm" />
            Price Range
          </label>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <span className="px-3 py-1.5 bg-primary-50 text-primary-700 rounded-md w-28 text-center tabular-nums">
                ₦{priceRange[0].toLocaleString()}
              </span>
              <span className="text-slate-400">—</span>
              <span className="px-3 py-1.5 bg-primary-50 text-primary-700 rounded-md w-28 text-center tabular-nums">
                ₦{priceRange[1].toLocaleString()}
              </span>
            </div>
            <div className="relative h-6 flex items-center">
              <div className="absolute w-full h-1.5 bg-slate-200 rounded-full pointer-events-none"></div>
              <div
                className="absolute h-1.5 bg-linear-to-r from-primary-500 to-primary-700 rounded-full pointer-events-none"
                style={{
                  left: `${minPercent}%`,
                  width: `${maxPercent - minPercent}%`,
                }}
              />
              <input
                type="range"
                className="absolute inset-0 w-full h-full appearance-none bg-transparent cursor-pointer z-20"
                min={minPrice}
                max={maxPrice}
                step={100}
                value={priceRange[0]}
                onChange={(e) => handleMinChange(Number(e.target.value))}
              />
              <input
                type="range"
                className="absolute inset-0 w-full h-full appearance-none bg-transparent cursor-pointer z-10"
                min={minPrice}
                max={maxPrice}
                step={100}
                value={priceRange[1]}
                onChange={(e) => handleMaxChange(Number(e.target.value))}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col w-full sm:w-auto">
          <label htmlFor="sort-filter" className="label-text">
            <LuArrowUpDown className="icon-sm" />
            Sort by Price
          </label>
          <div className="relative">
            <select
              id="sort-filter"
              value={sortOrder}
              onChange={(e) =>
                onSortChange(e.target.value as "none" | "asc" | "desc")
              }
              className="select-field w-full sm:w-40 pr-10"
            >
              <option value="none">Default</option>
              <option value="asc">Low to High</option>
              <option value="desc">High to Low</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <LuChevronDown className="icon-sm text-slate-500" />
            </div>
          </div>
        </div>

        {hasActiveFilters && (
          <button
            className="w-full sm:w-auto btn btn-secondary px-4 py-2.5 text-sm self-end hover:bg-red-50 hover:text-red-500 hover:border-red-200"
            onClick={() => {
              onCityChange("");
              onSortChange("none");
              onPriceRangeChange([minPrice, maxPrice]);
            }}
          >
            <LuX className="icon-sm mr-1.5" />
            Clear
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterBar;

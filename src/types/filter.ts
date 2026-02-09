export interface FilterBarProps {
  cities: string[];
  selectedCity: string;
  sortOrder: "none" | "asc" | "desc";
  priceRange: [number, number];
  minPrice: number;
  maxPrice: number;
  onCityChange: (city: string) => void;
  onSortChange: (order: "none" | "asc" | "desc") => void;
  onPriceRangeChange: (range: [number, number]) => void;
  totalProperties: number;
  filteredCount: number;
}

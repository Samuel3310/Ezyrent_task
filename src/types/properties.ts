export interface Property {
  id: number;
  title: string;
  location: string;
  city: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: "Apartment" | "House" | "Studio" | "Condo" | "Duplex";
  image: string;
  images: string[];
  description: string;
  amenities: string[];
  available: boolean;
}

export interface PropertyCardProps {
  property: Property;
  onClick: (property: Property) => void;
}

export interface PropertyModalProps {
  property: Property;
  onClose: () => void;
}

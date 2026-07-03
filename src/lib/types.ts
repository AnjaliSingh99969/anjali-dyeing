export type ServiceCategory =
  | "fabrics"
  | "buttons"
  | "threads"
  | "garments"
  | "samples";

export interface Service {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  description: string;
  image: string;
  priceFrom: number;
  unit: string;
  moq: string;
  turnaround: string;
  features: string[];
  popular?: boolean;
}

export interface CartItem {
  serviceId: string;
  quantity: number;
  notes?: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  hours: string;
  mapEmbed: string;
}

export interface QuoteFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  serviceType: string;
  quantity: string;
  colorRequirement: string;
  fabricType: string;
  deadline: string;
  message: string;
}

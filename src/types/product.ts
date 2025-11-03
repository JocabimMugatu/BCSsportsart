export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  images?: string[];
  sku: string;
  dimensions?: string;
  limitedEdition?: boolean;
  featured?: boolean;
}

export interface ProductMedia {
  alt: string;
  src: string;
}

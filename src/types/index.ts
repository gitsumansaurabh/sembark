export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string;
}

export interface Product {
  id: number;
  title: string;
  slug: string;
  price: number;
  description: string;
  category: Category;
  images: string[];
}

export type SortOption = "price-asc" | "price-desc";

export interface ProductQueryParams {
  categoryId?: number;
  title?: string;
  price_min?: number;
  price_max?: number;
  offset?: number;
  limit?: number;
}

export interface ProductFilters {
  categoryIds: number[];
  sort: SortOption | null;
}

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

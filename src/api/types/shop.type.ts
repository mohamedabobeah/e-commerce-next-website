
import { ProductType } from "./product.type";

// Filters of the shop page
export interface ShopQuery {
  keyword?: string;
  sort?: string;
  minPrice?: string;
  maxPrice?: string;
  brand?: string;
  category?: string[];
  page?: number;
  limit?: number;
}

// Products pagination response
export interface ProductsPage {
  products: ProductType[];
  currentPage: number;
  numberOfPages: number;
}

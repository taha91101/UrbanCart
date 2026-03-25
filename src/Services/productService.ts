import { Product } from '../types/product';

const PRODUCT_API_URL = 'https://dummyjson.com/products?limit=60';

type ProductApiResponse = {
  products: Product[];
};

export const fetchProducts = async (): Promise<Product[]> => {
  const response = await fetch(PRODUCT_API_URL);
  if (!response.ok) {
    throw new Error('Unable to fetch products');
  }

  const payload = (await response.json()) as ProductApiResponse;
  return payload.products ?? [];
};

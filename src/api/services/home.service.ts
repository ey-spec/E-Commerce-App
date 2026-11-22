import { Category } from "../types/category";
import { Product, ProductDetails } from "../types/product";

export async function getCategories(): Promise<Category[] | null> {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/categories",
    );

    if (!res.ok) throw new Error(`Request failed: ${res.status}`);

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("getCategories error:", error);
    return null;
  }
}

export async function getproducts(): Promise<Product[] | null> {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/products");

    if (!res.ok) throw new Error(`Request failed: ${res.status}`);

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("getCategories error:", error);
    return null;
  }
}

export async function getOneProduct(
  id: string,
): Promise<ProductDetails | null> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
    );

    if (!res.ok) throw new Error(`Request failed: ${res.status}`);

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("getCategories error:", error);
    return null;
  }
}

export async function getRelatedProducts(
  categoryId: string,
): Promise<Product[] | null> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products?category=${categoryId}`,
    );
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("getRelatedProducts error:", error);
    return null;
  }
}

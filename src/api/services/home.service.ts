import { Category } from "../types/category";
import { Product, ProductDetails } from "../types/product";

export async function getCategories(): Promise<Category[] | null> {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/categories",
      {
        cache: "force-cache",
      },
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
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/products", {
      next: { revalidate: 3600 },
    });

    if (!res.ok) throw new Error(`Request failed: ${res.status}`);

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("getproducts error:", error);
    return null;
  }
}

export async function getOneProduct(
  id: string,
): Promise<ProductDetails | null> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
      { next: { revalidate: 300 } }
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
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("getRelatedProducts error:", error);
    return null;
  }
}

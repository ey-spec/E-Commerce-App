import { getOneProduct, getRelatedProducts } from "@/api/services/home.service";
import { ProductDetails } from "@/api/types/product";
import ProductDetailsTop from "@/app/_components/ProductDetails/ProductDetailsTop";
import ProductTabs from "@/app/_components/ProductDetails/ProductsTabs";
import RelatedProducts from "@/app/_components/ProductDetails/RelatedProducts";
import { notFound } from "next/navigation";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getOneProduct(id);
  if (!product) notFound();

  const all = await getRelatedProducts(product.category._id);
  const related = all?.filter((p) => p._id !== product._id) ?? [];

  return (
    <>
      <ProductDetailsTop product={product} />
      <ProductTabs product={product} />
      <RelatedProducts products={related} />
    </>
  );
}

import { getAllProducts, getProductById } from "@/lib/products";
import { notFound } from "next/navigation";
import ProductClient from "./ProductClient";

export const instant = false;

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ id: p.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();
  return <ProductClient productId={id} />;
}
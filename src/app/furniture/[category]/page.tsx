import FurnitureContent from "@/components/sections/FurnitureContent";

export default async function FurnitureCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  return <FurnitureContent categorySlug={category} />;
}

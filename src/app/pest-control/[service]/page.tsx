import PestControlServiceDetail from "@/components/sections/PestControlServiceDetail";

export default async function PestControlServicePage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  return <PestControlServiceDetail serviceId={service} />;
}

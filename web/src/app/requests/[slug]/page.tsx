import { notFound } from "next/navigation";
import { AppShell } from "@/components/Sidebar";
import { RequestDetail } from "@/components/request-detail";
import { REQUEST_SLUGS, getRequest } from "@/lib/requests";

export function generateStaticParams() {
  return REQUEST_SLUGS.map((slug) => ({ slug }));
}

export default async function RequestPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const request = getRequest(slug);
  if (!request) notFound();
  return (
    <AppShell>
      <RequestDetail key={slug} R={request} />
    </AppShell>
  );
}

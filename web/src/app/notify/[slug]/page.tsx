import { notFound } from "next/navigation";
import { AppShell } from "@/components/Sidebar";
import { NotifyPage } from "@/components/notify-page";
import { UPDATE_SLUGS, getUpdate } from "@/lib/notify";

export function generateStaticParams() {
  return UPDATE_SLUGS.map((slug) => ({ slug }));
}

export default async function Notify({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const update = getUpdate(slug);
  if (!update) notFound();
  return (
    <AppShell>
      <NotifyPage key={slug} U={update} />
    </AppShell>
  );
}

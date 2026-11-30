import { AppShell } from "@/components/Sidebar";
import { RequestDetail } from "@/components/request-detail";

export function generateStaticParams() {
  return [{ slug: "slack-notifications-too-noisy" }];
}

export default function RequestPage() {
  // Every request opens the Slack notifications story for now; other requests are mocked by the same data.
  return (
    <AppShell>
      <RequestDetail />
    </AppShell>
  );
}

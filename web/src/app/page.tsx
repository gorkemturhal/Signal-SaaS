import { AppShell } from "@/components/Sidebar";
import { ChurnTrend, CustomerUpdates, DashboardHeader, InsightBanner, Kpis, LatestMessages, TopRequests } from "@/components/dashboard";

export default function Dashboard() {
  return (
    <AppShell>
      <DashboardHeader />
      <div className="flex flex-col gap-6 px-8 pt-6 pb-8">
        <InsightBanner />
        <Kpis />
        <TopRequests />
        <div className="grid grid-cols-3 gap-6">
          <ChurnTrend />
          <CustomerUpdates />
          <LatestMessages />
        </div>
      </div>
    </AppShell>
  );
}

import DashboardLayout from "@/components/layout/DashboardLayout";
import KpiCards from "@/components/dashboard/KpiCards";
import PipelineView from "@/components/dashboard/PipelineView";
import WeeklyTrends from "@/components/dashboard/WeeklyTrends";
import AiInsights from "@/components/dashboard/AiInsights";
import AlertsPanel from "@/components/dashboard/AlertsPanel";

const Index = () => (
  <DashboardLayout>
    <div className="mb-6">
      <h1 className="text-xl font-semibold text-foreground">Pipeline Health</h1>
      <p className="mt-1 text-sm text-muted-foreground">AI-powered insights into your CRM pipeline performance</p>
    </div>
    <div className="space-y-5">
      <KpiCards />
      <PipelineView />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <WeeklyTrends />
        <AiInsights />
      </div>
      <AlertsPanel />
    </div>
  </DashboardLayout>
);

export default Index;

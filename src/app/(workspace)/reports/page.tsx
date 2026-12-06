import { WorkspaceListPage } from "@/features/workspace/components/workspace-list-page";
import { getWorkspacePage } from "@/features/workspace/data/pages";

export default function ReportsPage() {
  return <WorkspaceListPage config={getWorkspacePage("reports")} path="reports" />;
}

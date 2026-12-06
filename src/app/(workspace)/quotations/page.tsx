import { WorkspaceListPage } from "@/features/workspace/components/workspace-list-page";
import { getWorkspacePage } from "@/features/workspace/data/pages";

export default function QuotationsPage() {
  return <WorkspaceListPage config={getWorkspacePage("quotations")} path="quotations" />;
}

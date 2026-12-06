import { WorkspaceListPage } from "@/features/workspace/components/workspace-list-page";
import { getWorkspacePage } from "@/features/workspace/data/pages";

export default function BuildingsPage() {
  return <WorkspaceListPage config={getWorkspacePage("buildings")} path="buildings" />;
}

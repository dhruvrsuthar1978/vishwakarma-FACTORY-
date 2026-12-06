import { WorkspaceListPage } from "@/features/workspace/components/workspace-list-page";
import { getWorkspacePage } from "@/features/workspace/data/pages";

export default function ClientsPage() {
  return <WorkspaceListPage config={getWorkspacePage("clients")} path="clients" />;
}

import { WorkspaceListPage } from "@/features/workspace/components/workspace-list-page";
import { getWorkspacePage } from "@/features/workspace/data/pages";

export default function InventoryPage() {
  return <WorkspaceListPage config={getWorkspacePage("inventory")} path="inventory" />;
}

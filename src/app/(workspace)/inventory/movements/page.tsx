import { WorkspaceListPage } from "@/features/workspace/components/workspace-list-page";
import { getWorkspacePage } from "@/features/workspace/data/pages";

export default function InventoryMovementsPage() {
  return <WorkspaceListPage config={getWorkspacePage("movements")} path="movements" />;
}

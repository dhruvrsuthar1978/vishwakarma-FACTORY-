import { WorkspaceListPage } from "@/features/workspace/components/workspace-list-page";
import { getWorkspacePage } from "@/features/workspace/data/pages";

export default function DeliveryChallansPage() {
  return <WorkspaceListPage config={getWorkspacePage("delivery-challans")} path="delivery-challans" />;
}

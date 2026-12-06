import { WorkspaceDetailPage } from "@/features/workspace/components/workspace-detail-page";
import { getWorkspacePage } from "@/features/workspace/data/pages";

export default async function DeliveryChallanDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <WorkspaceDetailPage id={id} section="delivery-challans" config={getWorkspacePage("delivery-challans")} />;
}

import { WorkspaceDetailPage } from "@/features/workspace/components/workspace-detail-page";
import { getWorkspacePage } from "@/features/workspace/data/pages";

export default async function BuildingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <WorkspaceDetailPage id={id} section="buildings" config={getWorkspacePage("buildings")} />;
}

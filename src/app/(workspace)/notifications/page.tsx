import { WorkspaceListPage } from "@/features/workspace/components/workspace-list-page";
import { getWorkspacePage } from "@/features/workspace/data/pages";

export default function NotificationsPage() {
  return <WorkspaceListPage config={getWorkspacePage("notifications")} path="notifications" />;
}

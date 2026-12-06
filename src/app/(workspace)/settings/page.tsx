import { WorkspaceListPage } from "@/features/workspace/components/workspace-list-page";
import { getWorkspacePage } from "@/features/workspace/data/pages";

export default function SettingsPage() {
  return <WorkspaceListPage config={getWorkspacePage("settings")} path="settings" />;
}

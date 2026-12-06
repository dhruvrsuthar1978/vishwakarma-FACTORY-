import { WorkspaceListPage } from "@/features/workspace/components/workspace-list-page";
import { getWorkspacePage } from "@/features/workspace/data/pages";

export default function CompaniesPage() {
  return <WorkspaceListPage config={getWorkspacePage("companies")} path="companies" />;
}

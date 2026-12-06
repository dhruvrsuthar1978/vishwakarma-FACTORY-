import { WorkspaceListPage } from "@/features/workspace/components/workspace-list-page";
import { getWorkspacePage } from "@/features/workspace/data/pages";

export default function EmployeesPage() {
  return <WorkspaceListPage config={getWorkspacePage("employees")} path="employees" />;
}

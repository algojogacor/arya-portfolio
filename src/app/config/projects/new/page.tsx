import { ConfigHeader } from "@/components/config/config-header";
import { ProjectForm } from "@/components/config/project-form";
import { requireAdmin } from "@/lib/auth";

export default async function NewProjectPage() {
  await requireAdmin();
  return <main className="config-page"><div className="config-shell"><ConfigHeader title="New project" /><section className="config-panel"><ProjectForm /></section></div></main>;
}

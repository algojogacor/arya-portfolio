import { notFound } from "next/navigation";
import { ConfigHeader } from "@/components/config/config-header";
import { ProjectForm } from "@/components/config/project-form";
import { requireAdmin } from "@/lib/auth";
import { getProjects } from "@/lib/content";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const projects = await getProjects({ includeDrafts: true });
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();
  return <main className="config-page"><div className="config-shell"><ConfigHeader title={`Edit ${project.title}`} /><section className="config-panel"><ProjectForm project={project} /></section></div></main>;
}

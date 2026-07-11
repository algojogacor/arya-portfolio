import Link from "next/link";
import { deleteProjectAction, saveProjectAction } from "@/app/config/actions";
import { MediaUploader } from "@/components/config/media-uploader";
import type { PortfolioProject } from "@/lib/portfolio-data";

export function ProjectForm({ project }: { project?: PortfolioProject }) {
  const metrics = project?.metrics.map((metric) => `${metric.label} | ${metric.value}`).join("\n") || "";
  const media = project?.media.map((item) => `${item.url} | ${item.alt} | ${item.caption || ""}`).join("\n") || "";
  return (
    <>
      <form action={saveProjectAction} className="config-form">
        <input type="hidden" name="id" value={project?.id || ""} />
        <div className="config-two"><Field name="title" label="Project title" value={project?.title || ""} required /><Field name="slug" label="Slug (optional)" value={project?.slug || ""} /></div>
        <div className="config-two"><Field name="indexLabel" label="Index label" value={project?.indexLabel || "01"} /><Field name="sortOrder" label="Sort order" type="number" value={String(project?.sortOrder ?? 1)} /></div>
        <Text name="summary" label="Short summary" value={project?.summary || ""} rows={4} />
        <div className="config-two"><Field name="role" label="Your role" value={project?.role || ""} /><Field name="year" label="Year / period" value={project?.year || ""} /></div>
        <Field name="status" label="Status" value={project?.status || ""} />
        <Text name="context" label="Context" value={project?.context || ""} />
        <Text name="problem" label="Problem" value={project?.problem || ""} />
        <Text name="constraints" label="Constraints" value={project?.constraints || ""} />
        <Text name="architecture" label="Architecture" value={project?.architecture || ""} />
        <Text name="decisions" label="Decisions" value={project?.decisions || ""} />
        <Text name="outcome" label="Outcome" value={project?.outcome || ""} />
        <Text name="learnings" label="Learnings" value={project?.learnings || ""} />
        <Text name="stack" label="Technology stack — one per line" value={project?.stack.join("\n") || ""} rows={6} />
        <Text name="features" label="Features — one per line" value={project?.features.join("\n") || ""} rows={6} />
        <Text name="metrics" label="Metrics — label | value" value={metrics} rows={5} />
        <Field name="coverUrl" label="Cover image URL" value={project?.coverUrl || ""} />
        <MediaUploader targetInputId="coverUrl" defaultFolder="projects" />
        <Text name="media" label="Gallery — url | alt | caption, one per line" value={media} rows={6} />
        <MediaUploader targetInputId="media" targetMode="append-media" defaultFolder="projects" />
        <div className="config-two"><Field name="repositoryUrl" label="Repository URL" value={project?.repositoryUrl || ""} /><Field name="liveUrl" label="Live URL" value={project?.liveUrl || ""} /></div>
        <div className="config-inline"><label><input type="checkbox" name="featured" defaultChecked={project?.featured ?? true} /> Featured on home</label><label><input type="checkbox" name="published" defaultChecked={project?.published ?? false} /> Published</label></div>
        <div className="config-actions"><button className="config-button" type="submit">{project ? "Save project" : "Create project"}</button>{project ? <Link className="config-button secondary" href={`/work/${project.slug}`} target="_blank">Preview ↗</Link> : null}</div>
      </form>
      {project ? <form action={deleteProjectAction} style={{ marginTop: 28 }}><input type="hidden" name="id" value={project.id} /><button className="config-button danger" type="submit">Delete project</button></form> : null}
    </>
  );
}

function Field({ name, label, value, type = "text", required = false }: { name: string; label: string; value: string; type?: string; required?: boolean }) { return <div className="config-field"><label htmlFor={name}>{label}</label><input id={name} name={name} type={type} defaultValue={value} required={required} /></div>; }
function Text({ name, label, value, rows = 5 }: { name: string; label: string; value: string; rows?: number }) { return <div className="config-field"><label htmlFor={name}>{label}</label><textarea id={name} name={name} defaultValue={value} rows={rows} /></div>; }

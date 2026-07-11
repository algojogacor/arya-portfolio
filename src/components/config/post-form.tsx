import Link from "next/link";
import { deletePostAction, savePostAction } from "@/app/config/actions";
import { MediaUploader } from "@/components/config/media-uploader";
import { MdxEditorField } from "@/components/config/mdx-editor-field";
import type { PortfolioPost } from "@/lib/portfolio-data";

export function PostForm({ post }: { post?: PortfolioPost }) {
  return (
    <>
      <form action={savePostAction} className="config-form">
        <input type="hidden" name="id" value={post?.id || ""} />
        <div className="config-two"><Field name="title" label="Title" value={post?.title || ""} required /><Field name="slug" label="Slug (optional)" value={post?.slug || ""} /></div>
        <Text name="excerpt" label="Excerpt" value={post?.excerpt || ""} rows={4} />
        <MdxEditorField name="content" label="Content (Markdown / MDX)" value={post?.content || ""} />
        <div className="config-two"><Field name="date" label="Date" type="date" value={post?.date || new Date().toISOString().slice(0,10)} /><Field name="readingTime" label="Reading time" value={post?.readingTime || "5 min"} /></div>
        <div className="config-two"><Field name="category" label="Category" value={post?.category || "Building"} /><Field name="coverUrl" label="Cover image URL" value={post?.coverUrl || ""} /></div>
        <MediaUploader targetInputId="coverUrl" defaultFolder="notes" />
        <Text name="tags" label="Tags — one per line" value={post?.tags.join("\n") || ""} rows={5} />
        <label><input type="checkbox" name="published" defaultChecked={post?.published ?? false} /> Published</label>
        <div className="config-actions"><button className="config-button" type="submit">{post ? "Save note" : "Create note"}</button>{post ? <Link className="config-button secondary" href={`/notes/${post.slug}`} target="_blank">Preview ↗</Link> : null}</div>
      </form>
      {post ? <form action={deletePostAction} style={{ marginTop: 28 }}><input type="hidden" name="id" value={post.id} /><button className="config-button danger" type="submit">Delete note</button></form> : null}
    </>
  );
}
function Field({ name, label, value, type = "text", required = false }: { name: string; label: string; value: string; type?: string; required?: boolean }) { return <div className="config-field"><label htmlFor={name}>{label}</label><input id={name} name={name} type={type} defaultValue={value} required={required} /></div>; }
function Text({ name, label, value, rows = 5 }: { name: string; label: string; value: string; rows?: number }) { return <div className="config-field"><label htmlFor={name}>{label}</label><textarea id={name} name={name} defaultValue={value} rows={rows} /></div>; }

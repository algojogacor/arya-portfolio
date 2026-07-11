import { notFound } from "next/navigation";
import { ConfigHeader } from "@/components/config/config-header";
import { PostForm } from "@/components/config/post-form";
import { requireAdmin } from "@/lib/auth";
import { getPosts } from "@/lib/content";

export default async function EditNotePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const posts = await getPosts(true);
  const post = posts.find((item) => item.id === id);
  if (!post) notFound();
  return <main className="config-page"><div className="config-shell"><ConfigHeader title="Edit note" /><section className="config-panel"><PostForm post={post} /></section></div></main>;
}

import { ConfigHeader } from "@/components/config/config-header";
import { PostForm } from "@/components/config/post-form";
import { requireAdmin } from "@/lib/auth";

export default async function NewNotePage() {
  await requireAdmin();
  return <main className="config-page"><div className="config-shell"><ConfigHeader title="New note" /><section className="config-panel"><PostForm /></section></div></main>;
}

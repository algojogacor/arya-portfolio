import { EditorPreview } from "@/components/config/editor-preview";
import { requireAdmin } from "@/lib/auth";
import { getAdminPortfolioDraft } from "@/lib/admin-content";

export default async function ConfigPreviewPage() {
  await requireAdmin();
  const content = await getAdminPortfolioDraft();
  if (!content.ok) return <main className="route-loading"><span>桜</span><p>{content.error}</p></main>;
  return <EditorPreview initialDraft={content.draft} />;
}

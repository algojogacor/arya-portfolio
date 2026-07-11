"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const Editor = dynamic(() => import("@/components/config/mdx-editor-inner"), { ssr: false, loading: () => <p className="config-help">Loading editor…</p> });

export function MdxEditorField({ name, label, value }: { name: string; label: string; value: string }) {
  const [markdown, setMarkdown] = useState(value);
  return (
    <div className="config-field">
      <label>{label}</label>
      <input type="hidden" name={name} value={markdown} />
      <div className="config-mdx"><Editor markdown={value} onChange={setMarkdown} /></div>
      <p className="config-help">Markdown shortcuts are supported. The content remains portable and stored as plain text.</p>
    </div>
  );
}

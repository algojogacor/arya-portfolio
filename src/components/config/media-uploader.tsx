"use client";

import { useState } from "react";

type TargetMode = "replace" | "append-media";

export function MediaUploader({
  onUploaded,
  targetInputId,
  targetMode = "replace",
  defaultFolder = "projects",
}: {
  onUploaded?: (url: string) => void;
  targetInputId?: string;
  targetMode?: TargetMode;
  defaultFolder?: "projects" | "profile" | "notes" | "diagrams";
}) {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState("");

  function writeToTarget(uploadedUrl: string) {
    if (!targetInputId) return;
    const target = document.getElementById(targetInputId);
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;

    if (targetMode === "append-media") {
      const line = `${uploadedUrl} | Project screenshot |`;
      target.value = target.value.trim() ? `${target.value.trim()}\n${line}` : line;
    } else {
      target.value = uploadedUrl;
    }

    target.dispatchEvent(new Event("input", { bubbles: true }));
    target.dispatchEvent(new Event("change", { bubbles: true }));
    target.focus();
  }

  async function upload() {
    const fileId = `media-file-${targetInputId || "general"}`;
    const folderId = `media-folder-${targetInputId || "general"}`;
    const fileInput = document.getElementById(fileId) as HTMLInputElement | null;
    const folderSelect = document.getElementById(folderId) as HTMLSelectElement | null;

    if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
      setStatus("Please select a file to upload.");
      return;
    }

    const file = fileInput.files[0];
    const folder = folderSelect?.value || defaultFolder;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    setStatus("Uploading…");
    const response = await fetch("/api/config/media", { method: "POST", body: formData });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      setStatus(data.error || "Upload failed.");
      return;
    }

    setUrl(data.url);
    writeToTarget(data.url);
    setStatus(targetInputId ? "Uploaded and inserted into the form." : "Uploaded. Copy this URL into a media field.");
    onUploaded?.(data.url);

    // Reset file input
    fileInput.value = "";
  }

  return (
    <div className="media-uploader config-form">
      <div className="config-field">
        <label htmlFor={`media-file-${targetInputId || "general"}`}>Upload to Supabase Storage</label>
        <input id={`media-file-${targetInputId || "general"}`} name="file" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" required />
      </div>
      <div className="config-field">
        <label htmlFor={`media-folder-${targetInputId || "general"}`}>Folder</label>
        <select id={`media-folder-${targetInputId || "general"}`} name="folder" defaultValue={defaultFolder}>
          <option value="projects">Projects</option>
          <option value="profile">Profile</option>
          <option value="notes">Notes</option>
          <option value="diagrams">Diagrams</option>
        </select>
      </div>
      <button className="config-button secondary" type="button" onClick={upload}>Upload media</button>
      {status ? <p className="config-help">{status}</p> : null}
      {url ? <input aria-label="Uploaded media URL" readOnly value={url} onFocus={(event) => event.currentTarget.select()} /> : null}
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function LoginForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const response = await fetch("/api/config/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "Password tidak valid.");
        return;
      }
      router.replace("/config/dashboard");
      router.refresh();
    } catch {
      setError("Tidak dapat menghubungi server.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="config-form" onSubmit={submit}>
      <div className="config-field">
        <label htmlFor="password">Admin password</label>
        <input id="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required disabled={!configured || busy} />
      </div>
      {!configured ? <p className="config-error">Supabase Auth atau identitas admin belum dikonfigurasi. Lihat <code>.env.example</code>.</p> : null}
      {error ? <p className="config-error" role="alert">{error}</p> : null}
      <button className="config-button" type="submit" disabled={!configured || busy}>{busy ? "Memverifikasi…" : "Masuk ke config"}</button>
    </form>
  );
}

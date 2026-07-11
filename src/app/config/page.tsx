import { redirect } from "next/navigation";
import { LoginForm } from "@/components/config/login-form";
import { getAdminState } from "@/lib/auth";

export default async function ConfigLoginPage() {
  const state = await getAdminState();
  if (state.authenticated) redirect("/config/dashboard");
  return (
    <main className="config-login">
      <div className="config-login-card">
        <p className="section-index">Private / 管理</p>
        <h1>Portfolio configuration</h1>
        <p>Masukkan password pemilik. Sesi diverifikasi di server dan disimpan sebagai cookie HTTP-only.</p>
        <LoginForm configured={state.configured} />
      </div>
    </main>
  );
}

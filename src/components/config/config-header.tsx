import Link from "next/link";
import { LogoutButton } from "@/components/config/logout-button";

export function ConfigHeader({ title = "Portfolio config" }: { title?: string }) {
  return (
    <>
      <header className="config-header">
        <div><p className="section-index">Private admin</p><h1>{title}</h1></div>
        <div className="config-actions"><Link className="config-button secondary" href="/" target="_blank">View website ↗</Link><LogoutButton /></div>
      </header>
      <nav className="config-tabs"><Link href="/config/dashboard">Overview & settings</Link><Link href="/config/projects/new">New project</Link><Link href="/config/notes/new">New note</Link></nav>
    </>
  );
}

"use client";

import { useMemo, useState } from "react";
import { MessageCircle, ReceiptText } from "lucide-react";

const jenisOptions = [
  { id: "company-profile", label: "Profil usaha", note: "Company profile: profil dan layanan" },
  { id: "landing-page", label: "Halaman promosi", note: "Landing page: satu penawaran, satu halaman" },
  { id: "katalog", label: "Katalog produk/jasa", note: "Daftar, foto, dan harga" },
  { id: "fitur-khusus", label: "Fitur khusus", note: "Formulir, dashboard, pencatatan" },
] as const;

const rekomendasi: Record<(typeof jenisOptions)[number]["id"], string> = {
  "company-profile": "Profil usaha ringkas: profil, layanan, galeri, dan kontak dalam satu alamat yang rapi.",
  "landing-page": "Halaman promosi fokus: satu penawaran, bukti singkat, dan tombol WhatsApp yang jelas.",
  katalog: "Katalog yang mudah dicari: daftar produk/jasa, foto, harga, dan tombol pesan per item.",
  "fitur-khusus": "Website dengan fitur khusus: kita petakan dulu alurnya sebelum harga final disepakati.",
};

const kebutuhanOptions = [
  { id: "domain-hosting", label: "Belum punya domain dan hosting" },
  { id: "materi", label: "Materi foto dan tulisan belum lengkap" },
  { id: "pemesanan", label: "Tombol pesan ke WhatsApp usaha" },
  { id: "cepat", label: "Ingin cepat rilis" },
] as const;

export function Estimator() {
  const [jenis, setJenis] = useState<(typeof jenisOptions)[number]["id"]>("company-profile");
  const [kebutuhan, setKebutuhan] = useState<string[]>(["pemesanan"]);
  const [usaha, setUsaha] = useState("");

  const jenisLabel = jenisOptions.find((item) => item.id === jenis)?.label ?? "Website";
  const kebutuhanLabels = kebutuhanOptions.filter((item) => kebutuhan.includes(item.id)).map((item) => item.label);

  const waHref = useMemo(() => {
    const lines = [
      "Halo Arya, saya mau konsultasi jasa pembuatan website.",
      "",
      `Jenis website: ${jenisLabel}`,
      `Rekomendasi awal: ${rekomendasi[jenis]}`,
      kebutuhanLabels.length ? `Kebutuhan: ${kebutuhanLabels.join("; ")}` : "Kebutuhan: belum ditentukan",
      usaha.trim() ? `Usaha saya: ${usaha.trim()}` : null,
      "",
      "Saya lihat harga mulai Rp800.000. Boleh dibantu perkiraan biayanya?",
    ].filter(Boolean);
    return `https://wa.me/6289505630895?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [jenis, jenisLabel, kebutuhanLabels, usaha]);

  function toggleKebutuhan(id: string) {
    setKebutuhan((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  return (
    <div className="jasa-estimator">
      <div className="jasa-estimator-form">
        <fieldset>
          <legend>1. Jenis website</legend>
          <div className="jasa-chip-grid">
            {jenisOptions.map((item) => (
              <button
                key={item.id}
                type="button"
                className={jenis === item.id ? "jasa-chip is-active" : "jasa-chip"}
                aria-pressed={jenis === item.id}
                onClick={() => setJenis(item.id)}
              >
                <strong>{item.label}</strong>
                <span>{item.note}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>2. Kebutuhan tambahan</legend>
          <div className="jasa-check-grid">
            {kebutuhanOptions.map((item) => (
              <label key={item.id} className={kebutuhan.includes(item.id) ? "jasa-check is-active" : "jasa-check"}>
                <input
                  type="checkbox"
                  checked={kebutuhan.includes(item.id)}
                  onChange={() => toggleKebutuhan(item.id)}
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="jasa-usaha-field">
          <span>3. Usaha Anda (boleh kosong)</span>
          <input
            type="text"
            value={usaha}
            onChange={(event) => setUsaha(event.target.value)}
            placeholder="Contoh: bengkel motor di Wonokromo"
            maxLength={80}
          />
        </label>
      </div>

      <aside className="jasa-nota" aria-label="Ringkasan pesanan">
        <p className="jasa-nota-head">
          <ReceiptText size={17} aria-hidden="true" />
          {usaha.trim() ? `Nota perkiraan untuk ${usaha.trim()}` : "Nota perkiraan"}
        </p>
        <p className="jasa-nota-rekomendasi">{rekomendasi[jenis]}</p>
        <dl>
          <div>
            <dt>Jenis</dt>
            <dd>{jenisLabel}</dd>
          </div>
          <div>
            <dt>Kebutuhan</dt>
            <dd>{kebutuhanLabels.length ? kebutuhanLabels.join("; ") : "Belum dipilih"}</dd>
          </div>
          {usaha.trim() ? (
            <div>
              <dt>Usaha</dt>
              <dd>{usaha.trim()}</dd>
            </div>
          ) : null}
          <div className="jasa-nota-total">
            <dt>Harga mulai</dt>
            <dd>Rp800.000</dd>
          </div>
        </dl>
        <p className="jasa-nota-note">
          Ini harga mulai, bukan harga final. Angka pastinya saya hitungkan setelah konsultasi dan
          disepakati tertulis sebelum DP 50% dibayar.
        </p>
        <a className="jasa-btn jasa-btn-primary jasa-nota-cta" href={waHref} target="_blank" rel="noreferrer">
          <MessageCircle size={17} aria-hidden="true" /> Kirim ringkasan ke WhatsApp
        </a>
      </aside>
    </div>
  );
}

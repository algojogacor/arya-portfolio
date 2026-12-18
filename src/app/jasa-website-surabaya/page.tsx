import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, Mail, MapPin, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/editorial/reveal";
import { Estimator } from "./estimator";
import { CtaBar } from "./cta-bar";
import "./jasa.css";

const PAGE_URL = "https://jasa.aryariap.my.id/";
const EMAIL = "aryarizkyardhipratama@gmail.com";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Konsultasi jasa website")}&body=${encodeURIComponent("Halo Arya, saya mau konsultasi pembuatan website.\n\nJenis usaha: \nWebsite yang diinginkan: \nPerkiraan waktu: \n")}`;
const WHATSAPP = `https://wa.me/6289505630895?text=${encodeURIComponent("Halo Arya, saya mau konsultasi jasa pembuatan website untuk usaha saya. Boleh dibantu perkiraan biayanya?")}`;

export const metadata: Metadata = {
  title: { absolute: "Jasa Pembuatan Website Surabaya untuk UMKM | Arya Rizky" },
  description:
    "Jasa pembuatan website di Surabaya untuk bisnis dan UMKM oleh Arya Rizky Ardhi Pratama, product builder dan mahasiswa FH UNAIR. Harga mulai Rp800.000, DP 50%, komunikasi langsung dengan pembuatnya.",
  keywords: [
    "jasa website Surabaya",
    "jasa pembuatan website Surabaya",
    "jasa website UMKM",
    "jasa pembuatan website UMKM",
    "Arya Rizky",
    "Arya Rizky web developer",
    "web developer Surabaya",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: PAGE_URL,
    siteName: "Arya Rizky",
    title: "Jasa Pembuatan Website Surabaya untuk UMKM | Arya Rizky",
    description:
      "Website company profile, landing page, dan katalog untuk bisnis dan UMKM Surabaya. Mulai Rp800.000, dibuat langsung oleh Arya Rizky Ardhi Pratama.",
    images: [{ url: "/og-image.png", width: 1344, height: 768, alt: "Arya Rizky, jasa pembuatan website Surabaya" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jasa Pembuatan Website Surabaya untuk UMKM | Arya Rizky",
    description: "Mulai Rp800.000. Company profile, landing page, dan katalog untuk bisnis dan UMKM Surabaya.",
    images: ["/og-image.png"],
  },
};

const jenisWebsite = [
  {
    nama: "Profil usaha (company profile)",
    isi: "Profil usaha, layanan, keunggulan, dan kontak dalam satu alamat yang rapi. Cocok untuk usaha jasa, klinik, sekolah, dan kantor yang ingin terlihat serius saat dicari calon pelanggan.",
    contoh: "Verax Press",
    href: "https://veraxpress.vercel.app",
  },
  {
    nama: "Halaman promosi (landing page)",
    isi: "Satu halaman fokus untuk satu penawaran: produk baru, promo, pendaftaran, atau acara. Isinya singkat, tombol kontaknya jelas, dan mudah dibagikan lewat WhatsApp maupun iklan.",
    contoh: "AVOID City",
    href: "https://avoidcity.web.id",
  },
  {
    nama: "Katalog produk dan jasa",
    isi: "Daftar produk atau layanan dengan foto, harga, dan tombol pesan. Pelanggan bisa lihat dulu sebelum bertanya, jadi chat yang masuk lebih siap beli.",
    contoh: "GriyaLapor",
    href: "https://griyalapor.aryariap.my.id",
  },
  {
    nama: "Website dengan fitur khusus",
    isi: "Formulir pemesanan, dashboard sederhana, pencatatan, atau alat bantu kerja seperti yang dipakai PPOB Wonoboyo. Dibahas dulu kebutuhannya, baru dihitung biayanya.",
    contoh: "PWA-PPOB",
    href: "https://pwa-ppob.vercel.app",
  },
];

const bukti = [
  {
    nama: "KontrakPaham",
    peran: "Legal tech",
    isi: "Aplikasi analisis klausul berisiko pada kontrak PDF dan DOCX Indonesia. Bukti bahwa website yang saya buat bukan cuma tampilan, tapi juga logika dan data di belakangnya.",
    href: "https://kontrakpaham.aryariap.my.id",
    cover: "/projects/kontrakpaham-cover.png",
    alt: "Tampilan aplikasi KontrakPaham",
  },
  {
    nama: "GriyaLapor",
    peran: "Produk web untuk usaha keluarga",
    isi: "Catatan keuangan untuk PPOB Wonoboyo, usaha pembayaran keluarga saya di Surabaya. Dipakai untuk kerja harian, bukan sekadar pajangan portofolio.",
    href: "https://griyalapor.aryariap.my.id",
    cover: "/projects/griyalapor-cover.png",
    alt: "Tampilan aplikasi GriyaLapor",
  },
];

const buktiLain = [
  {
    nama: "AVOID City",
    isi: "Portal komunitas dan sistem laporan turnamen Flash Peak dengan bot WhatsApp.",
    href: "https://avoidcity.web.id",
  },
  {
    nama: "Verax Press",
    isi: "Media digital independen dengan halaman redaksi, kebijakan, dan arsip artikel.",
    href: "https://veraxpress.vercel.app",
  },
  {
    nama: "PWA-PPOB",
    isi: "Dashboard operasional PPOB Wonoboyo: transaksi, kasbon, dan sinkronisasi data.",
    href: "https://pwa-ppob.vercel.app",
  },
  {
    nama: "Portfolio ini",
    isi: "Situs yang sedang Anda buka, tempat karya dan tulisan saya terkumpul.",
    href: "https://portfolio.aryariap.my.id",
  },
];

const termasuk = [
  "Desain menyesuaikan identitas usaha Anda, bukan template pasaran",
  "Tampilan rapi di HP dan komputer",
  "Tombol kontak langsung ke email atau WhatsApp usaha Anda",
  "Judul, deskripsi, dan struktur halaman disiapkan agar Google bisa membaca isi website Anda dengan benar",
  "Bantuan memasang domain dan hosting sampai website bisa dibuka publik",
  "Panduan singkat cara meminta perubahan konten setelah rilis",
];

const faktorHarga = [
  "Jumlah halaman dan banyaknya materi",
  "Fitur khusus seperti formulir pemesanan, dashboard, atau pembayaran",
  "Kebutuhan foto, tulisan, dan logo bila belum tersedia",
  "Domain dan hosting, dibayar sesuai harga penyedia dan atas nama Anda",
];

const proses = [
  {
    judul: "Konsultasi",
    isi: "Ceritakan usaha dan kebutuhan Anda lewat WhatsApp. Saya balas dengan pertanyaan seperlunya dan perkiraan biaya yang jujur, tanpa kewajiban lanjut.",
  },
  {
    judul: "Materi",
    isi: "Anda siapkan logo, foto, daftar layanan atau produk, dan kontak usaha. Belum punya sebagian? Kita bahas mana yang bisa saya bantu siapkan.",
  },
  {
    judul: "Desain",
    isi: "Saya buat rancangan tampilan halaman utama lebih dulu. Anda lihat, beri masukan, baru saya lanjutkan ke halaman lain.",
  },
  {
    judul: "Pembangunan",
    isi: "Website dibangun dan Anda bisa memantau hasilnya lewat tautan pratinjau. DP 50% dibayar sebelum tahap ini dimulai.",
  },
  {
    judul: "Revisi dan rilis",
    isi: "Perbaikan isi dan tampilan sesuai kesepakatan awal, lalu website dipasang di domain Anda. Sisa pembayaran setelah website rilis.",
  },
  {
    judul: "Pendampingan",
    isi: "Setelah rilis saya tetap bisa dihubungi untuk perubahan kecil dan pertanyaan. Untuk perawatan rutin, kita sepakati terpisah bila Anda butuh.",
  },
];

const faq = [
  {
    tanya: "Berapa lama website saya jadi?",
    jawab:
      "Tergantung jumlah halaman dan kelengkapan materi. Website profil sederhana biasanya selesai dalam hitungan hari sampai sekitar dua minggu setelah materi lengkap dan DP masuk. Perkiraan yang lebih pasti saya sampaikan setelah konsultasi, sebelum Anda membayar apa pun.",
  },
  {
    tanya: "Saya belum punya domain dan hosting. Bagaimana?",
    jawab:
      "Saya bantu pilihkan dan pasangkan. Domain dan hosting didaftarkan atas nama Anda sendiri, biayanya sesuai harga penyedia dan terpisah dari biaya pembuatan. Jadi website itu benar milik Anda, bukan menumpang di akun saya.",
  },
  {
    tanya: "Bisa revisi kalau ada yang kurang cocok?",
    jawab:
      "Bisa. Revisi isi dan tampilan yang masih dalam kesepakatan awal termasuk dalam pengerjaan. Kalau di tengah jalan Anda ingin menambah halaman atau fitur baru, biayanya kita bicarakan dulu sebelum dikerjakan, tidak ada tagihan kejutan.",
  },
  {
    tanya: "Materi apa saja yang perlu saya siapkan?",
    jawab:
      "Logo bila ada, foto usaha atau produk, daftar layanan beserta harga bila ingin ditampilkan, alamat, jam operasional, dan nomor kontak. Tulisan profil bisa saya bantu rapikan dari bahan yang Anda punya.",
  },
  {
    tanya: "Bagaimana cara pembayarannya?",
    jawab:
      "DP 50% sebelum pembangunan dimulai, sisanya setelah website rilis di domain Anda. Harga mulai Rp800.000 untuk website sederhana; angka final disepakati tertulis di awal, sebelum DP dibayar.",
  },
  {
    tanya: "Setelah rilis, siapa yang merawat website?",
    jawab:
      "Perubahan kecil sesekali bisa langsung hubungi saya. Bila Anda ingin perawatan rutin seperti pembaruan konten berkala, kita buat kesepakatan terpisah yang jelas isinya. Tanpa kesepakatan pun website tetap berjalan karena domain dan hosting atas nama Anda.",
  },
  {
    tanya: "Apakah website saya pasti muncul nomor satu di Google?",
    jawab:
      "Tidak ada yang bisa menjanjikan itu, dan saya tidak akan menjanjikannya. Yang saya siapkan adalah fondasinya: judul dan deskripsi halaman yang jelas, struktur yang rapi, dan halaman yang cepat dibuka. Posisi di Google juga dipengaruhi isi, ulasan, dan seberapa aktif usaha Anda memperbarui informasinya.",
  },
  {
    tanya: "Usaha saya di luar Surabaya, bisa?",
    jawab:
      "Bisa. Konsultasi dan pengerjaan dilakukan jarak jauh, materi dikirim lewat WhatsApp atau email. Berbasis di Surabaya hanya berarti saya paham konteks usaha lokal di sini, bukan batas wilayah layanan.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "Jasa Pembuatan Website Surabaya untuk UMKM | Arya Rizky",
      url: PAGE_URL,
      inLanguage: "id",
      dateModified: "2026-12-19",
    },
    {
      "@type": "Service",
      name: "Jasa Pembuatan Website Surabaya",
      serviceType: "Pembuatan website untuk bisnis dan UMKM",
      url: PAGE_URL,
      provider: {
        "@type": "Person",
        name: "Arya Rizky Ardhi Pratama",
        url: "https://portfolio.aryariap.my.id/",
        email: EMAIL,
        affiliation: { "@type": "CollegeOrUniversity", name: "Universitas Airlangga" },
        telephone: "+62-895-0563-0895",
        sameAs: [
          "https://github.com/algojogacor",
          "https://www.linkedin.com/in/aryarizkyardhipratama/",
        ],
      },
      areaServed: { "@type": "City", name: "Surabaya" },
      offers: {
        "@type": "Offer",
        priceCurrency: "IDR",
        price: "800000",
        description: "Harga mulai untuk website sederhana, DP 50%.",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.tanya,
        acceptedAnswer: { "@type": "Answer", text: item.jawab },
      })),
    },
  ],
};

export default function JasaWebsiteSurabayaPage() {
  return (
    <div className="jasa" lang="id">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="jasa-header">
        <div className="shell jasa-header-inner">
          <Link href="/" className="wordmark" aria-label="Kembali ke portfolio Arya Rizky">
            <span className="wordmark-mark" aria-hidden="true">AR</span>
            <span>ARYA RIZKY</span>
          </Link>
          <nav aria-label="Navigasi halaman jasa" className="jasa-nav">
            <a href="#jenis">Jenis website</a>
            <a href="#bukti">Bukti karya</a>
            <a href="#harga">Harga</a>
            <a href="#proses">Proses</a>
            <a href="#faq">Tanya jawab</a>
          </nav>
          <a className="jasa-header-cta" href={WHATSAPP} target="_blank" rel="noreferrer">
            <MessageCircle size={15} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </header>

      <main>
        <section className="jasa-hero">
          <div className="shell jasa-hero-grid">
            <Reveal className="jasa-hero-copy">
              <p className="jasa-label">Jasa website · Surabaya · untuk bisnis dan UMKM</p>
              <h1>
                Website usaha Anda, dibuat oleh <span className="jasa-underline">pembuatnya</span> langsung.
              </h1>
              <p className="jasa-lede">
                Saya Arya Rizky Ardhi Pratama, mahasiswa Fakultas Hukum Universitas Airlangga yang membangun
                produk web dan membantu operasional PPOB Wonoboyo, usaha pembayaran keluarga di Surabaya.
                Website Anda saya kerjakan sendiri, dari konsultasi pertama sampai rilis, dengan bahasa
                sehari-hari, bukan bahasa brosur agensi.
              </p>
              <div className="jasa-hero-actions">
                <a className="jasa-btn jasa-btn-primary" href={WHATSAPP} target="_blank" rel="noreferrer">
                  <MessageCircle size={17} aria-hidden="true" /> Konsultasi via WhatsApp
                </a>
                <a className="jasa-btn jasa-btn-ghost" href="#bukti">
                  Lihat bukti karya <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
              <p className="jasa-hero-note">
                <MapPin size={14} aria-hidden="true" /> Berbasis di Surabaya, melayani juga jarak jauh.
                Chat dibalas saya sendiri, bukan admin atau bot.
              </p>
              <svg className="jasa-etalase" viewBox="0 0 560 320" aria-hidden="true" focusable="false">
                <rect x="70" y="86" width="360" height="196" fill="#fffaf0" stroke="#141210" strokeWidth="5" />
                <g className="etalase-awning">
                  <path d="M52 92 L448 92 L428 140 L72 140 Z" fill="#c93a10" stroke="#141210" strokeWidth="5" />
                  <path d="M116 92 L104 140 M180 92 L172 140 M244 92 L240 140 M308 92 L308 140 M372 92 L380 140" stroke="#f6ecd9" strokeWidth="17" />
                  <path d="M52 92 L448 92 L428 140 L72 140 Z" fill="none" stroke="#141210" strokeWidth="5" />
                </g>
                <rect x="104" y="34" width="302" height="46" fill="#141210" />
                <text x="255" y="66" textAnchor="middle" fontFamily="Archivo, Arial, sans-serif" fontWeight="900" fontSize="24" letterSpacing="2" fill="#f6ecd9">ETALASE ONLINE</text>
                <circle className="etalase-lamp" cx="392" cy="57" r="13" fill="#f4511e" stroke="#141210" strokeWidth="4" />
                <rect x="98" y="162" width="196" height="92" fill="#efe0c3" stroke="#141210" strokeWidth="4" />
                <g className="etalase-bars" fill="#c93a10">
                  <rect x="122" y="196" width="18" height="44" />
                  <rect x="154" y="182" width="18" height="58" />
                  <rect x="186" y="204" width="18" height="36" />
                  <rect x="218" y="174" width="18" height="66" />
                  <rect x="250" y="190" width="18" height="50" />
                </g>
                <line x1="108" y1="240" x2="284" y2="240" stroke="#141210" strokeWidth="4" />
                <rect x="322" y="162" width="76" height="120" fill="#141210" />
                <circle cx="382" cy="224" r="6" fill="#f6ecd9" />
                <g className="etalase-receipt">
                  <rect x="452" y="120" width="78" height="118" fill="#fffaf0" stroke="#141210" strokeWidth="4" />
                  <path d="M466 146 H516 M466 168 H516 M466 190 H498" stroke="#5c554b" strokeWidth="6" />
                  <text x="491" y="222" textAnchor="middle" fontFamily="Space Mono, monospace" fontWeight="700" fontSize="15" fill="#c93a10">ORDER</text>
                </g>
                <g transform="translate(0,-16)"><g className="etalase-tag">
                  <path d="M452 252 L512 252 L530 274 L512 296 L452 296 Z" fill="#ffe08a" stroke="#141210" strokeWidth="4" />
                  <circle cx="466" cy="274" r="5" fill="#fffaf0" stroke="#141210" strokeWidth="3" />
                  <text x="494" y="281" textAnchor="middle" fontFamily="Space Mono, monospace" fontWeight="700" fontSize="14" fill="#141210">BUKA</text>
                </g></g>
                <line x1="34" y1="282" x2="536" y2="282" stroke="#141210" strokeWidth="6" />
                <path d="M70 300 H150 M210 300 H330 M390 300 H500" stroke="#141210" strokeWidth="4" strokeDasharray="14 12" />
              </svg>
            </Reveal>

            <Reveal className="jasa-ticket-wrap" delay={0.08}>
              <aside className="jasa-ticket" aria-label="Ringkasan harga">
                <p className="jasa-ticket-label">Harga mulai</p>
                <p className="jasa-ticket-price">Rp800.000</p>
                <p className="jasa-ticket-sub">untuk website sederhana, disepakati tertulis sebelum mulai</p>
                <ul className="jasa-ticket-list">
                  <li><Check size={15} aria-hidden="true" /> DP 50% sebelum mulai. Untuk harga Rp800.000, DP-nya Rp400.000</li>
                  <li><Check size={15} aria-hidden="true" /> Sisa Rp400.000 dibayar setelah website rilis</li>
                  <li><Check size={15} aria-hidden="true" /> Domain dan hosting atas nama Anda</li>
                  <li><Check size={15} aria-hidden="true" /> Komunikasi langsung dengan pembuatnya</li>
                </ul>
                <a className="jasa-ticket-cta" href="#harga">
                  Rincian harga <ArrowDown size={15} aria-hidden="true" />
                </a>
              </aside>
            </Reveal>
          </div>
        </section>


        <section id="jenis" className="jasa-section">
          <div className="shell">
            <Reveal>
              <p className="jasa-label">01 · Jenis website</p>
              <h2 className="jasa-h2">Mau dibuatkan yang seperti apa?</h2>
              <p className="jasa-section-lede">
                Empat bentuk yang paling sering dibutuhkan usaha kecil dan menengah. Tautan karya terkait di
                bawah adalah karya nyata yang bisa Anda buka sekarang, bukan contoh karangan.
              </p>
            </Reveal>
            <ol className="jasa-index">
              {jenisWebsite.map((item, i) => (
                <li key={item.nama}>
                  <Reveal className="jasa-index-row" delay={i * 0.04}>
                    <span className="jasa-index-num">{String(i + 1).padStart(2, "0")}</span>
                    <div className="jasa-index-main">
                      <h3>{item.nama}</h3>
                      <p>{item.isi}</p>
                    </div>
                    <a className="jasa-index-link" href={item.href} target="_blank" rel="noreferrer">
                      Karya terkait: {item.contoh} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="bukti" className="jasa-section jasa-section-tint">
          <div className="shell">
            <Reveal>
              <p className="jasa-label">02 · Bukti karya</p>
              <h2 className="jasa-h2">Bukan janji. Ini yang sudah berjalan.</h2>
              <p className="jasa-section-lede">
                Saya tidak menampilkan testimoni atau angka yang tidak bisa Anda periksa. Silakan buka
                langsung karya berikut dan nilai sendiri.
              </p>
            </Reveal>
            <div className="jasa-proof-grid">
              {bukti.map((item, i) => (
                <Reveal key={item.nama} delay={i * 0.06}>
                  <article className="jasa-proof">
                    <a className="jasa-proof-cover" href={item.href} target="_blank" rel="noreferrer" aria-label={`Buka ${item.nama}`}>
                      <span className="jasa-proof-bar"><i aria-hidden="true" />{item.href.replace("https://", "")}</span>
                      <Image src={item.cover} alt={item.alt} width={925} height={570} sizes="(max-width: 820px) 100vw, 560px" />
                    </a>
                    <p className="jasa-proof-role">{item.peran}</p>
                    <h3>{item.nama}</h3>
                    <p>{item.isi}</p>
                    <a className="jasa-text-link" href={item.href} target="_blank" rel="noreferrer">
                      Buka situsnya <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
            <ul className="jasa-proof-list">
              {buktiLain.map((item) => (
                <li key={item.nama}>
                  <a href={item.href} target="_blank" rel="noreferrer">
                    <strong>{item.nama}</strong>
                    <span>{item.isi}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="estimator" className="jasa-section jasa-section-estimator">
          <div className="shell">
            <Reveal>
              <p className="jasa-label">03 · Susun kebutuhan</p>
              <h2 className="jasa-h2">Pilih kebutuhan Anda, ringkasannya siap dikirim.</h2>
              <p className="jasa-section-lede">
                Ini bukan kalkulator harga. Pilih jenis website dan kebutuhan Anda, lalu kirim
                ringkasannya ke WhatsApp saya sebagai bahan konsultasi. Harga mulai tetap Rp800.000;
                angka finalnya saya hitungkan setelah tahu kebutuhan Anda, bukan ditebak alat ini.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <Estimator />
            </Reveal>
          </div>
        </section>

        <section id="harga" className="jasa-section jasa-section-dark">
          <div className="shell jasa-price-grid">
            <Reveal>
              <p className="jasa-label jasa-label-light">04 · Harga</p>
              <h2 className="jasa-h2 jasa-h2-light">Mulai Rp800.000, jelas dari awal.</h2>
              <p className="jasa-price-lede">
                Angka itu untuk website sederhana seperti company profile atau landing page. Bila kebutuhan
                Anda lebih besar, saya hitungkan dulu dan Anda putuskan tanpa tekanan. Tidak ada biaya
                tersembunyi: yang disepakati di awal adalah yang Anda bayar. DP 50% itu bagian dari harga total, bukan biaya tambahan di luar harga.
              </p>
              <div className="jasa-price-terms">
                <div>
                  <p className="jasa-price-term-num">50%</p>
                  <p>DP sebelum pembangunan dimulai. Contoh harga Rp800.000: DP Rp400.000.</p>
                </div>
                <div>
                  <p className="jasa-price-term-num">50%</p>
                  <p>sisanya setelah website rilis di domain Anda. Contoh di atas: Rp400.000.</p>
                </div>
              </div>
              <a className="jasa-btn jasa-btn-light" href={WHATSAPP} target="_blank" rel="noreferrer">
                <MessageCircle size={17} aria-hidden="true" /> Minta perkiraan biaya
              </a>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="jasa-price-cols">
                <div>
                  <h3>Sudah termasuk</h3>
                  <ul>
                    {termasuk.map((item) => (
                      <li key={item}><Check size={15} aria-hidden="true" /> {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Yang memengaruhi harga</h3>
                  <ul>
                    {faktorHarga.map((item) => (
                      <li key={item}><span className="jasa-dash" aria-hidden="true" /> {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="proses" className="jasa-section">
          <div className="shell jasa-process-grid">
            <Reveal className="jasa-process-head">
              <p className="jasa-label">05 · Proses kerja</p>
              <h2 className="jasa-h2">Enam langkah, Anda tahu sedang di mana.</h2>
              <p className="jasa-section-lede">
                Tidak ada tahap yang hilang di tengah jalan. Setiap langkah selesai, Anda lihat hasilnya
                sebelum lanjut ke langkah berikutnya.
              </p>
            </Reveal>
            <ol className="jasa-steps">
              {proses.map((item, i) => (
                <li key={item.judul}>
                  <Reveal className="jasa-step" delay={i * 0.03}>
                    <span className="jasa-step-num">{i + 1}</span>
                    <div>
                      <h3>{item.judul}</h3>
                      <p>{item.isi}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="jasa-section jasa-section-tint">
          <div className="shell jasa-why-grid">
            <Reveal>
              <p className="jasa-label">06 · Kenapa dengan saya</p>
              <h2 className="jasa-h2">Pembuatnya sekaligus yang mengangkat telepon.</h2>
            </Reveal>
            <Reveal delay={0.05} className="jasa-why-copy">
              <p>
                Saya mahasiswa Fakultas Hukum Universitas Airlangga yang membangun produk web, termasuk
                KontrakPaham untuk membaca risiko klausul kontrak. Latar hukum itu membuat saya terbiasa
                memikirkan hal yang sering dilupakan pembuat website: kejelasan kesepakatan, kepemilikan
                domain atas nama Anda, dan isi halaman yang tidak menjanjikan hal yang tidak bisa
                dipertanggungjawabkan usaha Anda.
              </p>
              <p>
                Sehari-hari saya juga membantu operasional PPOB Wonoboyo, usaha pembayaran keluarga di
                Surabaya, jadi saya paham ritme usaha kecil: pelanggan bertanya lewat chat, harga harus
                jelas, dan website harus membantu, bukan menambah pekerjaan.
              </p>
              <p>
                Karena dikerjakan sendiri, yang Anda ajak bicara dari konsultasi sampai rilis adalah orang
                yang sama yang menulis kodenya. Kalau ada yang kurang cocok, Anda sampaikan langsung, bukan
                lewat antrean tiket.
              </p>
              <Link className="jasa-text-link" href="/">
                Kenalan lebih jauh di portfolio <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </section>

        <section id="faq" className="jasa-section">
          <div className="shell jasa-faq-grid">
            <Reveal>
              <p className="jasa-label">07 · Tanya jawab</p>
              <h2 className="jasa-h2">Yang sering ditanyakan sebelum mulai.</h2>
              <p className="jasa-section-lede">
                Pertanyaan lain? Tulis saja lewat WhatsApp, saya jawab apa adanya.
              </p>
            </Reveal>
            <div className="jasa-faq">
              {faq.map((item) => (
                <details key={item.tanya} className="jasa-faq-item">
                  <summary>{item.tanya}</summary>
                  <p>{item.jawab}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="jasa-closing">
          <div className="shell jasa-closing-inner">
            <Reveal>
              <p className="jasa-label jasa-label-light">Mulai konsultasi</p>
              <h2>Ceritakan usaha Anda. Saya balas dengan perkiraan biaya.</h2>
              <p>
                Kirim pesan berisi jenis usaha dan website seperti apa yang Anda bayangkan. Saya balas dengan
                pertanyaan seperlunya dan perkiraan biaya. Konsultasi awal ini gratis dan tidak mengikat.
              </p>
              <div className="jasa-closing-actions">
                <a className="jasa-btn jasa-btn-light" href={WHATSAPP} target="_blank" rel="noreferrer">
                  <MessageCircle size={17} aria-hidden="true" /> Chat WhatsApp 0895-0563-0895
                </a>
                <a className="jasa-btn jasa-btn-outline-light" href={MAILTO}>
                  <Mail size={17} aria-hidden="true" /> {EMAIL}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="jasa-footer">
        <div className="shell jasa-footer-inner">
          <p>
            © {new Date().getFullYear()} Arya Rizky Ardhi Pratama · Surabaya
            <br />
            Halaman ini saya rawat sendiri, terakhir diperbarui 19 Desember 2026.
          </p>
          <nav aria-label="Tautan lain">
            <Link href="/">Portfolio</Link>
            <Link href="/work">Semua karya</Link>
            <a href="https://github.com/algojogacor" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/aryarizkyardhipratama/" target="_blank" rel="noreferrer">LinkedIn</a>
          </nav>
        </div>
      </footer>

      <a className="jasa-wa-float" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Konsultasi jasa website via WhatsApp">
        <MessageCircle size={20} aria-hidden="true" />
        <span>Konsultasi gratis</span>
      </a>
      <CtaBar href={WHATSAPP} />
    </div>
  );
}

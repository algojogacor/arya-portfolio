# DESIGN.md: jasa.aryariap.my.id

## Identitas
"Toko digital Surabaya": halaman jasa sebagai tempat sendiri dengan
bahasa visual mandiri, bukan turunan desain portfolio editorial dan
bukan tiruan situs referensi. Energinya storefront berani: tipografi
display raksasa, kontras tinggi, shadow keras, label mono, frame
karya, strip berjalan, tombol WhatsApp melayang.

## Motif
Nota dan label harga: tiket harga Rp800.000 dengan garis putus-putus,
stempel "Surabaya", label section seperti label rak toko. Motif ini
nyambung ke dunia UMKM dan PPOB Wonoboyo, tempat Arya bekerja.

## Palet
- Kertas krem hangat #f6ecd9, kertas dalam #efe0c3, nota #fffaf0
- Tinta hitam pekat #141210
- Oranye sinyal/stempel #f4511e (aksen utama, section penutup)
- Biru tautan #1d4ed8 seperlunya untuk tautan teks
- Hijau WhatsApp hanya pada tombol melayang

## Tipografi
- Display: Archivo 800/900, huruf besar, tracking rapat
- Badan: Archivo 500/600
- Label dan harga: Space Mono

## Aturan
- Border 2.5 sampai 3px tinta, shadow keras offset, sudut siku.
- Bukti selalu nyata: cover proyek asli, tautan live, tanpa
  testimoni atau angka karangan.
- Motion: reveal saat scroll, strip jenis website berjalan;
  keduanya menghormati prefers-reduced-motion.
- Mobile 320 sampai 420px: satu kolom, target sentuh minimal 44px,
  tidak ada overflow horizontal.
- Canonical https://jasa.aryariap.my.id/ (satu konstanta PAGE_URL).
- Revisi 2026-12-13: FAQ berlatar polos; teks kecil di atas oranye
  memakai oranye gelap #c93a10 (putih 5.13:1, AA), oranye terang
  #f4511e hanya display besar/dekorasi; CTA mobile sticky bar
  setelah hero (desktop tetap tombol melayang); adegan SVG
  etalase bergerak (bar order steps, lampu, nota, label BUKA)
  transform/opacity saja, berhenti saat prefers-reduced-motion.

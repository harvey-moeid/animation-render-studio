# Cara pakai

1. Pemilik mengaktifkan GitHub Pages sekali: Settings → Pages → Deploy from a branch → `main` / root.
2. Buka halaman studio dari Android, pilih komposisi/kualitas/FPS, tekan "Buat Issue Render".
3. Issue Form terbuka terisi; periksa lalu kirim.
4. Dispatcher (Phase 2, workflow ditambah pemilik) memvalidasi author terhadap
   `configs/allowlist.json` dan input terhadap `schemas/render-job.schema.json`,
   lalu memicu render di repo privat `animation-universe`.
5. MP4 hasil dipublikasikan sebagai Release di repo publik `animation-render`;
   status akhir dikomentari di issue.

Sampai dispatcher aktif, render dijalankan lewat Render MW dari chat.

## PWA

Studio ini PWA: buka dari Android (Chrome), menu ⋮ → "Tambahkan ke layar utama" / "Instal aplikasi". Sesudah terpasang tampil layar penuh seperti aplikasi dan shell-nya bisa dibuka offline; membuat issue render tetap butuh internet dan login GitHub.

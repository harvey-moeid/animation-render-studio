# Cara pakai

1. Buka halaman studio dari Android, pilih komposisi/kualitas (FPS tetap 30), tekan "Buat Issue Render".
2. Issue Form terbuka terisi; periksa lalu kirim. Hanya akun di `configs/allowlist.json` yang diproses.
3. Dispatcher memvalidasi input terhadap `schemas/render-job.schema.json`, memicu render di repo privat `animation-universe`, dan menandai issue QUEUED.
4. Worker menandai RENDERING, lalu COMPLETED + tautan Release MP4 di `animation-render` atau FAILED; label akhir terpasang, label queued/rendering dihapus, issue ditutup otomatis (workflow final — lihat docs/PHASE2.md).
5. Riwayat: tautan issue render + Release di halaman studio.

## PWA
Studio ini PWA: buka dari Android (Chrome), menu ⋮ → "Tambahkan ke layar utama" / "Instal aplikasi". Shell bisa dibuka offline; membuat issue render tetap butuh internet dan login GitHub.

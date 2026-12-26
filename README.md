# Animation Render Studio

Studio publik (GitHub Pages/PWA) untuk meminta render episode Animation Universe dari Android.
Repo ini hanya berisi UI, daftar komposisi/parameter yang diizinkan, Issue Form, schema, validator, dan dokumentasi.
Source engine, karakter, aset, dan token TIDAK ada di sini — semuanya di repo privat `animation-universe`.

## Cara pakai
1. Buka halaman studio (GitHub Pages repo ini), pilih komposisi/kualitas (FPS 30).
2. Tekan "Buat Issue Render" — Issue Form terbuka sudah terisi; kirim issue.
3. Dispatcher memvalidasi author (allowlist) + input, lalu memicu render di repo privat.
4. Status di issue: QUEUED → RENDERING → COMPLETED (tautan Release MP4) / FAILED, label akhir terpasang, issue ditutup otomatis. Hasil MP4 di repo publik `animation-render`.

## Status
- Phase 2 dispatcher SUDAH jalan: issue #9/#11 COMPLETED (Release job-9/job-11), #8 FAILED.
- Workflow final (label akhir + penutupan issue otomatis) siap salin di `docs/workflow-siap-salin/dispatcher.yml` — pemilik repo menyalinnya ke `.github/workflows/dispatcher.yml` lewat web GitHub (konektor Muse tidak punya izin workflow). Instruksi lengkap: `your_files/phase2-workflow-final-siap-salin.md` di workspace Muse.
- Phase 6 pengerasan: CSP, validasi catatan di klien, schema job ketat, fps hanya 30. Lihat `docs/PHASE2.md` + `docs/KEAMANAN.md`.

## PWA
Buka dari Android (Chrome), menu ⋮ → "Tambahkan ke layar utama" / "Instal aplikasi". Shell bisa dibuka offline; membuat issue render tetap butuh internet dan login GitHub.

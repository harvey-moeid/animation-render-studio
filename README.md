# Animation Render Studio

Studio publik (GitHub Pages) untuk meminta render episode Animation Universe dari Android.
Repo ini hanya berisi UI, daftar komposisi/parameter yang diizinkan, Issue Form, schema, dan dokumentasi.
Source engine, karakter, aset, dan token TIDAK ada di sini — semuanya di repo privat `animation-universe`.

## Cara pakai
1. Buka halaman studio (GitHub Pages repo ini).
2. Pilih komposisi, kualitas, dan FPS dari daftar yang diizinkan.
3. Tekan "Buat Issue Render" — Issue Form terbuka sudah terisi.
4. Kirim issue. Hanya akun di `configs/allowlist.json` yang diproses.

## Status
- Phase 1: UI + Issue Form + schema + allowlist (repo ini).
- Dispatcher (workflow yang memvalidasi issue lalu memicu render di repo privat) belum aktif:
  file workflow harus ditambahkan pemilik repo sendiri. Sampai itu ada, render berjalan lewat Render MW.
- Hasil MP4 dipublikasikan di repo publik `animation-render`.

## GitHub Pages
Deploy dijalankan oleh `.github/workflows/pages.yml` setiap ada push ke `main`, atau manual dari tab Actions.
Pengaturan sekali saja (pemilik repo): Settings → Pages → Build and deployment → Source: **GitHub Actions**.

## PWA

Studio ini PWA: buka dari Android (Chrome), menu ⋮ → "Tambahkan ke layar utama" / "Instal aplikasi". Sesudah terpasang tampil layar penuh seperti aplikasi dan shell-nya bisa dibuka offline; membuat issue render tetap butuh internet dan login GitHub.

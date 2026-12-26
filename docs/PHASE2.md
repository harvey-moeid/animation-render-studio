# Phase 2 — Authorized Render Workflow

Alur: Studio (publik) → Issue Form → Dispatcher (workflow studio) validasi allowlist+schema+idempotency → repository_dispatch → Render Worker (workflow repo privat universe) validasi ulang → Remotion render → Release MP4 di repo publik animation-render → komentar status + label akhir + issue ditutup.

## Status nyata 2026-12-26
- Dispatcher + worker SUDAH jalan: issue #9 dan #11 COMPLETED, MP4 terbit sebagai Release `job-9` dan `job-11` di animation-render.
- Issue #8 FAILED. Penyebab pastinya TIDAK ada di bukti lokal/dokumen repo ini; jangan menebak — cek komentar FAILED di issue #8 dan log run Actions universe pada waktu itu. Dugaan yang belum terverifikasi (mis. secret/workflow belum lengkap pada percobaan awal) bukan kesimpulan.
- Kekurangan versi awal: penutupan issue + label akhir belum otomatis, label masih `queued` sesudah selesai/gagal. Diperbaiki di workflow final siap salin (di bawah); issue lama #8/#9/#11 dibersihkan sekali dengan perintah dari `scripts/job-status.mjs` (lihat your_files/phase2-workflow-final-siap-salin.md).

## Keamanan
- Hanya author di `configs/allowlist.json` (harvey-moeid). Lainnya: label `rejected`, komentar alasan aman, issue ditutup, tidak ada dispatch.
- Input issue tidak tepercaya: hanya enum composition/quality + fps 30 (komposisi terdaftar 30fps; fps lain ditolak validator) + note maks 120 tanpa karakter shell. Tidak ada interpolasi input ke shell; nilai lewat env/payload JSON dan divalidasi `scripts/job-validate.mjs` di kedua repo (jobId/issueNumber/author juga berpola ketat).
- Idempotency: jobId = `job-<nomor issue>`; edit issue tidak memicu render baru (dispatcher hanya `issues: opened`); label `queued/rendering/completed/failed/rejected` menandai state dan label lama selalu dihapus saat state berubah; worker concurrency 1, timeout 45 menit. Quality diterapkan nyata sebagai crf (draft 28, standard 18, high 14).
- Secret (Harvey buat sendiri di Settings → Secrets, JANGAN lewat chat): studio `DISPATCH_TOKEN` (fine-grained PAT hanya animation-universe, Actions write + Contents read); universe `PUBLISH_TOKEN` (animation-render Contents write + animation-render-studio Issues write).
- Repo publik tidak berisi source/aset privat/token. Log tidak mencetak secret.

## Job state
SUBMITTED → VALIDATING → REJECTED | QUEUED → RENDERING → COMPLETED | FAILED; CANCEL_REQUESTED → CANCELLED (manual: tutup issue + cancel run di Actions). State akhir (COMPLETED/FAILED/REJECTED) selalu: komentar status, label akhir terpasang, label queued/rendering terhapus, issue ditutup.

## Yang harus Harvey lakukan sekali (workflow final)
1. Salin `docs/workflow-siap-salin/dispatcher.yml` (repo studio) ke `.github/workflows/dispatcher.yml` dan `docs/workflow-siap-salin/render-worker.yml` (repo universe) ke `.github/workflows/render-worker.yml` lewat web GitHub — konektor Muse tidak punya izin workflow. Isi lengkap + instruksi: `your_files/phase2-workflow-final-siap-salin.md`.
2. Bila label completed/failed/rendering/rejected belum ada di repo studio, workflow mencoba membuatnya (`gh label create --force`); bila token tidak berizin membuat label, buat manual sekali di Issues → Labels.
3. Uji: buat issue render dari studio; cek QUEUED → RENDERING → COMPLETED + tautan Release + issue tertutup.

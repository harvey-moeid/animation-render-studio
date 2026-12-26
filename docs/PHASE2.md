# Phase 2 — Authorized Render Workflow

Alur: Studio (publik) → Issue Form → Dispatcher (workflow studio) validasi allowlist+schema+idempotency → repository_dispatch → Render Worker (workflow repo privat universe) validasi ulang → Remotion render → Release MP4 di repo publik animation-render → komentar status+tautan di issue studio.

## Keamanan
- Hanya author di `configs/allowlist.json` (harvey-moeid). Lainnya: label `rejected`, komentar alasan aman, issue ditutup, tidak ada dispatch.
- Input issue tidak tepercaya: hanya enum composition/quality/fps + note maks 120 tanpa karakter shell. Tidak ada interpolasi input ke shell; nilai lewat env/payload JSON dan divalidasi `scripts/job-validate.mjs` di kedua repo.
- Idempotency: jobId = `job-<nomor issue>`; edit issue tidak memicu render baru (dispatcher hanya `issues: opened`); label `queued/rendering/completed/failed` menandai state; worker concurrency 1.
- Kuota: 1 job aktif (concurrency group render, cancel-in-progress false), timeout 45 menit.
- Secret (Harvey buat sendiri di Settings → Secrets, JANGAN lewat chat):
  - Repo studio: `DISPATCH_TOKEN` fine-grained PAT hanya repo animation-universe, izin Actions write + Contents read.
  - Repo universe: `PUBLISH_TOKEN` fine-grained PAT repo animation-render (Contents write, untuk Release) + animation-render-studio (Issues write, untuk komentar status).
- Repo publik tidak berisi source/aset privat/token. Log tidak mencetak secret.

## Job state
SUBMITTED → VALIDATING → REJECTED | QUEUED → RENDERING → COMPLETED | FAILED; CANCEL_REQUESTED → CANCELLED (manual: tutup issue + cancel run di Actions).

## Yang harus Harvey lakukan sekali
1. Buat 2 secret di atas.
2. Tambahkan 2 file workflow dari `docs/workflow-siap-salin/` (konektor Muse tidak punya izin workflow):
   - studio: `.github/workflows/dispatcher.yml`
   - universe: `.github/workflows/render-worker.yml`
3. Uji: buat issue render dari studio; cek komentar QUEUED lalu COMPLETED + tautan Release.

# Keamanan

- Repo publik ini tidak berisi source engine, karakter, aset privat, token, atau secret.
- Isi issue adalah input tidak tepercaya: hanya composition/quality dari allowlist, fps 30, note maks 120 tanpa karakter shell; jobId/issueNumber/author berpola ketat. Divalidasi `scripts/job-validate.mjs` di studio dan diulang di repo universe; tidak ada interpolasi input ke shell.
- Tidak ada kode/skrip/path bebas dari issue yang dijalankan di runner.
- Hanya akun di `configs/allowlist.json` yang diproses; perubahan allowlist hanya lewat commit pemilik. Issue di luar allowlist/invalid: label rejected + ditutup, tanpa dispatch.
- Credential dispatcher/publisher disimpan sebagai secret repo izin minimal, tidak pernah ke browser, log, atau issue.
- Halaman studio: CSP `default-src 'self'`, referrer no-referrer, tanpa skrip pihak ketiga; catatan divalidasi di klien sebelum issue dibuat.

# Keamanan

- Repo publik ini tidak berisi source engine, karakter, aset privat, token, atau secret.
- Isi issue adalah input tidak tepercaya: hanya composition/quality/fps dari allowlist schema.
- Tidak ada kode/skrip/path bebas dari issue yang dijalankan di runner.
- Hanya akun di `configs/allowlist.json` yang diproses; perubahan allowlist hanya lewat commit pemilik.
- Credential dispatcher/publisher (Phase 2) disimpan sebagai secret repo dengan izin minimal,
  tidak pernah ke browser, log, atau issue.

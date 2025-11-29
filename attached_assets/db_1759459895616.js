const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(':memory:');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS recording (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    jenis_sapi TEXT,
    jenis_kelamin TEXT,
    tanggal_datang TEXT,
    tanggal_keluar TEXT,
    harga_beli REAL,
    harga_jual REAL,
    bobot_datang REAL,
    bobot_keluar REAL,
    pakan_harian REAL,
    adg REAL,
    bcs TEXT,
    umur INTEGER,
    varietas TEXT
  )`);
});

module.exports = db;

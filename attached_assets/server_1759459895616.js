const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Halaman utama (daftar data)
app.get('/', (req, res) => {
  db.all('SELECT * FROM recording', [], (err, rows) => {
    if (err) throw err;
    res.render('index', { data: rows });
  });
});

// Form tambah data
app.get('/add', (req, res) => {
  res.render('add');
});

// Proses tambah data
app.post('/add', (req, res) => {
  const {
    jenis_sapi, jenis_kelamin, tanggal_datang, tanggal_keluar,
    harga_beli, harga_jual, bobot_datang, bobot_keluar,
    pakan_harian, bcs, umur, varietas
  } = req.body;

  let adg = null;
  if (bobot_datang && bobot_keluar && tanggal_datang && tanggal_keluar) {
    const start = new Date(tanggal_datang);
    const end = new Date(tanggal_keluar);
    const days = (end - start) / (1000 * 60 * 60 * 24);
    if (days > 0) {
      adg = (bobot_keluar - bobot_datang) / days;
    }
  }

  db.run(`INSERT INTO recording 
    (jenis_sapi, jenis_kelamin, tanggal_datang, tanggal_keluar,
    harga_beli, harga_jual, bobot_datang, bobot_keluar,
    pakan_harian, adg, bcs, umur, varietas)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [jenis_sapi, jenis_kelamin, tanggal_datang, tanggal_keluar,
    harga_beli, harga_jual, bobot_datang, bobot_keluar,
    pakan_harian, adg, bcs, umur, varietas],
    (err) => {
      if (err) throw err;
      res.redirect('/');
    }
  );
});

// Hapus data
app.post('/delete/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM recording WHERE id = ?', [id], (err) => {
    if (err) throw err;
    res.redirect('/');
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

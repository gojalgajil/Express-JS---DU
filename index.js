// const express = require('day8expressjs')
import express from "express"; //buat bikin web server
import path from "path"; // buat modul bawaan node.js untuk ngelola path folder/file, biar path tetep bener semua
import { fileURLToPath } from "url"; //fileURLToPath buat konversi import.meta.url menjadi path file lokal
import { dirname } from "path"; //dirname buat ambil nama folder darii suatu path file

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
//buat di dirname ambil foldernya

const app = express()
const port = 5000

// ngasih tau kalau lokasi file .hbs ada di src/views
app.set('view engine', 'hbs');
app.set("views", path.join(__dirname, "src/views"));
// app.set('views', 'src/views'); //tambahin

// app.use("/assets", express.static('src/assets')); //buat jalanin style/semua aset
app.use(express.static(path.join(__dirname, "src")));
// req dari client ke server (frontend ke backend)
// res (respon) : dari server ke client
app.get('/', (req, res) => {
  res.render("index");
});

app.get('/contact', (req, res) => {
  res.render("contact");
});

app.get('/project', (req, res) => {
  res.render("project");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import pool from "./db.js"; // koneksi PostgreSQL

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = 3000;

// Middleware untuk membaca data dari form & JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Folder statis
app.use(express.static(path.join(__dirname, "src")));

// View engine
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "src/views"));

// ------------------- ROUTES -------------------

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

app.get("/project", (req, res) => {
  res.render("project");
});

// ------------------- API -------------------

// Tambah project baru
app.post("/project", async (req, res) => {
  const { name, start, end, desc } = req.body;
  console.log("📩 Data diterima:", req.body);

  try {
    const query = `
      INSERT INTO project ("projectname", "startDate", "endDate", "description")
      VALUES ($1, $2, $3, $4)
    `;
    await pool.query(query, [name, start, end, desc]);
    res.send("Project added successfully!");
  } catch (err) {
    console.error("❌ Error tambah project:", err);
    res.status(500).send("Terjadi kesalahan saat menambahkan project");
  }
});
// Ambil semua project
app.get("/projects", async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM public."project" ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error("❌ Error ambil project:", err);
    res.status(500).json({ error: "Gagal ambil data project" });
  }
});

app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.send(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Koneksi gagal");
  }
});

// Jalankan server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});

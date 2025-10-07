import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import pkg from "pg";

const { Pool } = pkg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = 5000;

// PostgreSQL connection
const pool = new Pool({
  user: "postgres",       // ganti sesuai username PostgreSQL
  host: "localhost",
  database: "projects",     // ganti sesuai nama database
  password: "Gojal3009", // ganti password PostgreSQL
  port: 5432,
});

// Setup view engine & static files
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "src/views"));
app.use(express.static(path.join(__dirname, "src")));
app.use(express.json()); // biar bisa terima JSON dari frontend

// Routes
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

app.get("/project", (req, res) => {
  res.render("project");
});

// Fetch projects from PostgreSQL
app.get("/projects-data", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM projects"); // table 'projects' harus ada
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});


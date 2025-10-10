import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import pool from "./db.js"; // koneksi PostgreSQL
import bcrypt from "bcrypt";
import flash from "express-flash";
import session from "express-session";
import multer from "multer";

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

app.use(session({
  secret: 'secretkey',
  resave: false,
  saveUninitialized: true,
}));
app.use(flash());

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './src/assets/uploads')
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage: storage })

// ------------------- ROUTES -------------------

app.get("/", async (req, res) => {
  let userData;

  if (req.session.user) {
    try {
      const query = `SELECT profile FROM public.user WHERE email='${req.session.user.email}'`;
      const result = await pool.query(query);

      userData = {
        name: req.session.user.name,
        email: req.session.user.email,
        profile: result.rows[0].profile,
      };
    } 
    catch (err) {
      console.error("Error ambil profile:", err);
    }
  }

  // harus ada yang login, kalau nggak nanti undefined
  res.render("index", { userData });
});

app.get("/logout", (req,res) => {
  req.session.destroy();
  res.redirect("/");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

app.get("/project", (req, res) => {
  res.render("project");
});

// ------------------- API -------------------

// Tambah project baru
app.post("/project", upload.single('image'), async (req, res) => {
  const { projectname, startDate, endDate, description } = req.body;
    const imageFilename = req.file ? req.file.filename : null;
  // const { name, start, end, desc } = req.body;
  // const image = req.file ? req.file.filename : null;

  console.log("Data diterima:", req.body);
  console.log("File diterima:", req.file);

  try {
    const query = `
      INSERT INTO project ("projectname", "startDate", "endDate", "description", "image")
      VALUES ($1, $2, $3, $4, $5)
    `;
    // await pool.query(query, [name, start, end, desc, image]);
    await pool.query(query, [projectname, startDate, endDate, description, imageFilename]);

    console.log("Project berhasil masuk ke database!");
    res.status(200).send("Project added successfully!");
  } catch (err) {
    console.error("Error tambah project:", err);
    res.status(500).send("Terjadi kesalahan saat menambahkan project");
  }
});

// Ambil semua project
app.get("/projects", async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM public."project" ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error("Error ambil project:", err);
    res.status(500).json({ error: "Gagal ambil data project" });
  }
});

app.use("/uploads", express.static(path.join(__dirname, "src/assets/uploads")));

app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.send(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Koneksi gagal");
  }
});

app.get("/login", login);
app.post("/login", handleLogin);

app.get("/register", register);
app.post("/register", upload.single('profile'), handleRegister);

function register(req, res){
  res.render("register", {message: req.flash("error") });
}

async function handleRegister(req, res) {
  let {name, email, password} = req.body;

  // return console.log(req.file); // biar muncul keterangan filenya di terminal

  const isRegistered = await pool.query(
    `SELECT * FROM public.user WHERE email='${email}'`)

  if(isRegistered.rows.length > 0){
    console.log("Email sudah terdaftar", email);
    req.flash("error", "email sudah terdaftar");
    return res.redirect("/register");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const query = `INSERT INTO public.user(email, password, name, profile) VALUES ('${email}', '${hashedPassword}', '${name}', '${req.file.filename}')`;

  console.log(req.body);
  const result = await pool.query(query)
  res.redirect("login");
} 

function login(req, res){
  res.render("login", {message:req.flash('error')});
}

async function handleLogin(req, res){
  const {email, password} = req.body

  const isRegistered = await pool.query(
    `SELECT * FROM public.user WHERE email='${email}'`);
  
  if (isRegistered.rows.length === 0) return res.redirect("/login");
  
  const isMatch = await bcrypt.compare(password, isRegistered.rows[0].password)
  
  if(!isMatch){
    req.flash ("error", "password salah");
    return res.redirect('/login')
  }

  req.session.user = {
    name : isRegistered.rows[0].name,
    email : isRegistered.rows[0].email,
  };

  // req.session.destroy()

  res.redirect("/");
    
}

// Jalankan server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});

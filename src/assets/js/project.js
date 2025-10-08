// project.js

// Tambah project baru
// Tambah project baru
async function addProject(event) {
  event.preventDefault();

  const name = document.getElementById("projectName").value;
  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;
  const desc = document.getElementById("description").value;

  try {
    const response = await fetch("/project", {  // 🔥 ubah di sini
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, start, end, desc }),
    });

    if (!response.ok) throw new Error("Gagal menambahkan project");

    alert("✅ Project berhasil ditambahkan!");
    document.getElementById("projectForm").reset();
    await renderProjects();
  } catch (err) {
    console.error(err);
    alert("❌ Terjadi kesalahan saat menambahkan project");
  }
}

// Tampilkan semua project dari database
async function renderProjects() {
  try {
    const response = await fetch("/projects");
    const projects = await response.json();

    const list = document.getElementById("projectList");
    list.innerHTML = "";

    projects.forEach((p) => {
      list.innerHTML += `
        <div class="col-md-4">
          <div class="card h-100">
            <div class="card-body">
              <h5 class="card-title">${p.projectname}</h5>
              <p class="card-text"><strong>Duration:</strong> ${p.startdate} - ${p.enddate}</p>
              <p>${p.description}</p>
            </div>
          </div>
        </div>
      `;
    });
  } catch (err) {
    console.error("Gagal ambil data project:", err);
  }
}

// Render saat halaman dibuka
renderProjects();



// // ambil id dari URL
// const urlParams = new URLSearchParams(window.location.search);
// const id = urlParams.get("id");

// // ambil project dari localStorage
// let projects = JSON.parse(localStorage.getItem("projects")) || [];
// let project = projects[id];

// // render ke halaman
// let detailContainer = document.getElementById("detail");

// if (project) {
//   detailContainer.innerHTML = `
//     <div class="card">
//       <img src="${project.image}" class="card-img-top">
//       <div class="card-body">
//         <h3>${project.name}</h3>
//         <p><strong>Duration:</strong> ${project.start} - ${project.end}</p>
//         <p>${project.desc}</p>
//         <p><strong>Tech:</strong> ${project.techs.join(", ")}</p>
//       </div>
//     </div>
//   `;
// } else {
//   detailContainer.innerHTML = `<p>Project tidak ditemukan.</p>`;
// }

// Ambil project dari localStorage
let projects = JSON.parse(localStorage.getItem("projects")) || [];

// Simpan project ke localStorage
function saveProjects() {
  localStorage.setItem("projects", JSON.stringify(projects));
}

// Render project ke halaman
function renderProjects() {
  const list = document.getElementById("projectList");
  list.innerHTML = "";

  projects.forEach((p, index) => {
    list.innerHTML += `
      <div class="col-md-4">
        <div class="card h-100">
          <img src="${p.image}" class="card-img-top" alt="${p.name}">
          <div class="card-body">
            <h5 class="card-title">${p.name}</h5>
            <p class="card-text"><strong>Duration:</strong> ${p.start} - ${p.end}</p>
            <p>${p.desc}</p>
            <p><strong>Tech:</strong> ${p.techs.join(", ")}</p>
          </div>
        </div>
      </div>
    `;
  });
}

// Tambah project baru
function addProject(event) {
  event.preventDefault();

  const name = document.getElementById("projectName").value;
  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;
  const desc = document.getElementById("description").value;

  // Ambil technologies yang dicentang
  const techs = [];
  ["nodejs", "reactjs", "nextjs", "typescript"].forEach(id => {
    const el = document.getElementById(id);
    if (el.checked) techs.push(el.value);
  });

  // Ambil file image (convert ke Base64)
  const imageInput = document.getElementById("image");
  if (imageInput.files.length > 0) {
    const file = imageInput.files[0];
    const reader = new FileReader();

    reader.onload = function(e) {
      const imageBase64 = e.target.result;

      const newProject = { name, start, end, desc, techs, image: imageBase64 };
      projects.push(newProject);
      saveProjects();
      renderProjects();
      document.getElementById("projectForm").reset();
    };

    reader.readAsDataURL(file); // convert file → base64
  } else {
    // Kalau tidak upload gambar
    const newProject = { name, start, end, desc, techs, image: "" };
    projects.push(newProject);
    saveProjects();
    renderProjects();
    document.getElementById("projectForm").reset();
  }
}

// Render ulang setiap refresh halaman
renderProjects();


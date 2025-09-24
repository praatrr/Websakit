function uploadTugas(event) {
  event.preventDefault();
  const file = document.getElementById("file").value;
  const desc = document.getElementById("desc").value;
  if (file) {
    alert("Tugas berhasil diupload!\nDeskripsi: " + desc);
  } else {
    alert("Pilih file dulu!");
  }
  return false;
}

function login(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  if (email && pass) {
    alert("Login berhasil untuk: " + email);
  } else {
    alert("Isi email & password!");
  }
  return false;
}
// Accordion Interaktif
document.querySelectorAll(".accordion-btn").forEach(button => {
  button.addEventListener("click", () => {
    const content = button.nextElementSibling;

    // Tutup semua accordion lain
    document.querySelectorAll(".accordion-content").forEach(item => {
      if (item !== content) {
        item.style.display = "none";
      }
    });

    // Toggle buka/tutup
    content.style.display = content.style.display === "block" ? "none" : "block";
  });
});
// Preview nama file
const fileInput = document.getElementById("fileInput");
const fileName = document.getElementById("fileName");

if (fileInput) {
  fileInput.addEventListener("change", () => {
    fileName.textContent = fileInput.files.length > 0
      ? `📄 File dipilih: ${fileInput.files[0].name}`
      : "Belum ada file dipilih";
  });
}

// Simulasi submit
const uploadForm = document.querySelector(".upload-form");
if (uploadForm) {
  uploadForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("✅ Tugas berhasil dikirim!");
    uploadForm.reset();
    fileName.textContent = "Belum ada file dipilih";
  });
}

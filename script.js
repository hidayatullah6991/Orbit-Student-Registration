const form = document.getElementById("registrationForm");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const reasonInput = document.getElementById("reason");
const charCount = document.getElementById("charCount");

document.getElementById("year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu");
  });
});

reasonInput.addEventListener("input", () => {
  charCount.textContent = `${reasonInput.value.length} karakter`;
});

const validators = {
  fullName: value => value.trim().length >= 3 ? "" : "Nama lengkap minimal 3 karakter.",
  nim: value => /^[0-9]{5,20}$/.test(value.trim()) ? "" : "NIM harus terdiri dari 5–20 angka.",
  email: value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? "" : "Masukkan alamat email yang valid.",
  studyProgram: value => value.trim() ? "" : "Program studi wajib diisi.",
  reason: value => value.trim().length >= 10 ? "" : "Alasan bergabung minimal 10 karakter."
};

function showFieldError(fieldName, message) {
  const field = document.getElementById(fieldName);
  const error = document.getElementById(`${fieldName}Error`);
  error.textContent = message;
  field.classList.toggle("input-invalid", Boolean(message));
  field.setAttribute("aria-invalid", String(Boolean(message)));
}

Object.keys(validators).forEach(fieldName => {
  const field = document.getElementById(fieldName);
  field.addEventListener("input", () => {
    showFieldError(fieldName, validators[fieldName](field.value));
  });
});

form.addEventListener("submit", event => {
  event.preventDefault();
  let isValid = true;

  Object.entries(validators).forEach(([fieldName, validate]) => {
    const message = validate(document.getElementById(fieldName).value);
    showFieldError(fieldName, message);
    if (message) isValid = false;
  });

  const consent = document.getElementById("consent");
  const consentError = document.getElementById("consentError");
  consentError.textContent = consent.checked ? "" : "Persetujuan wajib dicentang.";
  if (!consent.checked) isValid = false;

  const alertBox = document.getElementById("formAlert");
  alertBox.hidden = false;

  if (!isValid) {
    alertBox.className = "form-alert error";
    alertBox.textContent = "Pendaftaran belum dapat dikirim. Periksa kembali data yang ditandai.";
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const registration = {
    id: `ORBIT-${Date.now()}`,
    fullName: document.getElementById("fullName").value.trim(),
    nim: document.getElementById("nim").value.trim(),
    email: document.getElementById("email").value.trim(),
    studyProgram: document.getElementById("studyProgram").value.trim(),
    reason: document.getElementById("reason").value.trim(),
    registeredAt: new Date().toISOString()
  };

  // Demo front-end: simpan di browser, bukan ke server organisasi.
  try {
    const records = JSON.parse(localStorage.getItem("orbitRegistrations") || "[]");
    records.push(registration);
    localStorage.setItem("orbitRegistrations", JSON.stringify(records));
  } catch (error) {
    alertBox.className = "form-alert error";
    alertBox.textContent = "Browser tidak mengizinkan penyimpanan lokal. Aktifkan penyimpanan browser lalu coba lagi.";
    return;
  }

  alertBox.className = "form-alert success";
  alertBox.textContent = `Pendaftaran berhasil, ${registration.fullName}! Data demo tersimpan di browser ini. Pengurus perlu menghubungi Anda melalui ${registration.email}.`;
  form.reset();
  charCount.textContent = "0 karakter";
  Object.keys(validators).forEach(fieldName => showFieldError(fieldName, ""));
  consentError.textContent = "";
});

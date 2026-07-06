// ===============================
// ID Card Generator
// ===============================

const orgName = document.getElementById("orgName");
const logoUpload = document.getElementById("logoUpload");
const photoUpload = document.getElementById("photoUpload");

const nameInput = document.getElementById("name");
const genderInput = document.getElementById("gender");
const ageInput = document.getElementById("age");
const fatherInput = document.getElementById("father");
const dobInput = document.getElementById("dob");
const bloodInput = document.getElementById("blood");
const studyInput = document.getElementById("study");
const addressInput = document.getElementById("address");
const mobileInput = document.getElementById("mobile");
const emailInput = document.getElementById("email");
const validInput = document.getElementById("valid");

const orgPreview = document.getElementById("orgPreview");
const logoPreview = document.getElementById("logoPreview");
const photoPreview = document.getElementById("photoPreview");

const previewName = document.getElementById("previewName");
const previewGender = document.getElementById("previewGender");
const previewAge = document.getElementById("previewAge");
const previewFather = document.getElementById("previewFather");
const previewDob = document.getElementById("previewDob");
const previewBlood = document.getElementById("previewBlood");
const previewStudy = document.getElementById("previewStudy");
const previewAddress = document.getElementById("previewAddress");
const previewMobile = document.getElementById("previewMobile");
const previewEmail = document.getElementById("previewEmail");
const previewValid = document.getElementById("previewValid");
const idNumber = document.getElementById("idNumber");
const qrContainer = document.getElementById("qrcode");
const idCard = document.getElementById("idCard");

const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");
const printBtn = document.getElementById("printBtn");
const resetBtn = document.getElementById("resetBtn");

const defaultLogo = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
  <rect width="120" height="120" rx="24" fill="#e3f2fd"/>
  <circle cx="60" cy="46" r="24" fill="#1565C0"/>
  <path d="M28 100c6-20 24-31 32-31s26 11 32 31" fill="#42A5F5"/>
</svg>`);

const defaultPhoto = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
  <rect width="160" height="160" rx="24" fill="#f5f7fa"/>
  <circle cx="80" cy="62" r="32" fill="#90caf9"/>
  <path d="M34 132c8-26 34-40 46-40s38 14 46 40" fill="#1565C0"/>
</svg>`);

function setTextOrFallback(element, value, fallback = "-") {
    element.textContent = value ? value : fallback;
}

function updatePreviewFromForm() {
    orgPreview.textContent = orgName.value || "Organization Name";
    setTextOrFallback(previewName, nameInput.value);
    setTextOrFallback(previewGender, genderInput.value);
    setTextOrFallback(previewAge, ageInput.value);
    setTextOrFallback(previewFather, fatherInput.value);
    setTextOrFallback(previewDob, dobInput.value);
    setTextOrFallback(previewBlood, bloodInput.value);
    setTextOrFallback(previewStudy, studyInput.value);
    setTextOrFallback(previewAddress, addressInput.value);
    setTextOrFallback(previewMobile, mobileInput.value);
    setTextOrFallback(previewEmail, emailInput.value);
    setTextOrFallback(previewValid, validInput.value);
}

function generateRandomID() {
    const random = Math.floor(Math.random() * 900000) + 100000;
    return "ID2026" + random;
}

function renderQRCode() {
    qrContainer.innerHTML = "";

    if (typeof QRCode === "undefined") {
        return;
    }

    new QRCode(qrContainer, {
        text: `${nameInput.value || "student"}\n${idNumber.textContent}`,
        width: 90,
        height: 90,
        colorDark: "#000000",
        colorLight: "#ffffff"
    });
}

function validateRequiredFields() {
    const requiredFields = [nameInput, fatherInput, ageInput, dobInput, bloodInput, studyInput];

    const missing = requiredFields.some((field) => field.value.trim() === "");

    if (missing) {
        alert("Please fill all required fields.");
        return false;
    }

    return true;
}

function generateCard() {
    if (!validateRequiredFields()) {
        return false;
    }

    updatePreviewFromForm();
    idNumber.textContent = generateRandomID();
    renderQRCode();
    return true;
}

function resetCard() {
    const fields = document.querySelectorAll(".form-container input, .form-container select, .form-container textarea");

    fields.forEach((field) => {
        if (field.type === "file") {
            field.value = "";
        } else {
            field.value = "";
        }
    });

    orgPreview.textContent = "Organization Name";
    previewName.textContent = "-";
    previewGender.textContent = "-";
    previewAge.textContent = "-";
    previewFather.textContent = "-";
    previewDob.textContent = "-";
    previewBlood.textContent = "-";
    previewStudy.textContent = "-";
    previewAddress.textContent = "-";
    previewMobile.textContent = "-";
    previewEmail.textContent = "-";
    previewValid.textContent = "-";
    idNumber.textContent = "ID202600001";
    qrContainer.innerHTML = "";
    logoPreview.src = defaultLogo;
    photoPreview.src = defaultPhoto;
}

async function downloadCardAsPNG() {
    if (!generateCard()) {
        return;
    }

    if (typeof html2canvas === "undefined") {
        alert("PNG export is unavailable right now.");
        return;
    }

    const canvas = await html2canvas(idCard, {
        backgroundColor: "#ffffff",
        scale: 2
    });

    const link = document.createElement("a");
    const filename = `${(nameInput.value || "student").toLowerCase().replace(/\s+/g, "-")}-id-card.png`;
    link.download = filename;
    link.href = canvas.toDataURL("image/png");
    link.click();
}

orgName.addEventListener("input", updatePreviewFromForm);
nameInput.addEventListener("input", updatePreviewFromForm);
genderInput.addEventListener("change", updatePreviewFromForm);
ageInput.addEventListener("input", updatePreviewFromForm);
fatherInput.addEventListener("input", updatePreviewFromForm);
dobInput.addEventListener("input", updatePreviewFromForm);
bloodInput.addEventListener("change", updatePreviewFromForm);
studyInput.addEventListener("input", updatePreviewFromForm);
addressInput.addEventListener("input", updatePreviewFromForm);
mobileInput.addEventListener("input", updatePreviewFromForm);
emailInput.addEventListener("input", updatePreviewFromForm);
validInput.addEventListener("input", updatePreviewFromForm);

photoUpload.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) {
        photoPreview.src = defaultPhoto;
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        photoPreview.src = e.target.result;
    };
    reader.readAsDataURL(file);
});

logoUpload.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) {
        logoPreview.src = defaultLogo;
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        logoPreview.src = e.target.result;
    };
    reader.readAsDataURL(file);
});

generateBtn.addEventListener("click", function () {
    if (generateCard()) {
        alert("ID Card Generated Successfully!");
    }
});

downloadBtn.addEventListener("click", function () {
    downloadCardAsPNG().catch(() => {
        alert("PNG export failed.");
    });
});

printBtn.addEventListener("click", function () {
    if (generateCard()) {
        window.print();
    }
});

resetBtn.addEventListener("click", function () {
    resetCard();
    alert("Form Reset Successfully!");
});

logoPreview.src = defaultLogo;
photoPreview.src = defaultPhoto;
updatePreviewFromForm();
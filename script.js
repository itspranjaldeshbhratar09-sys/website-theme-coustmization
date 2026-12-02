// Feature 1, 2, 3, 4: Live Theme Customizer Controls (studio.html)
const bgColorInput = document.getElementById("bgColor");
const textColorInput = document.getElementById("textColor");
const fontFamilySelect = document.getElementById("fontFamily");
const fontSizeInput = document.getElementById("fontSize");
const borderRadiusInput = document.getElementById("borderRadius");
const darkModeBtn = document.getElementById("darkModeBtn");
const resetBtn = document.getElementById("resetBtn");
const previewBox = document.getElementById("previewBox");

function updatePreview() {
  if (!previewBox) return;

  const bg = bgColorInput.value;
  const text = textColorInput.value;
  const font = fontFamilySelect.value;
  const size = fontSizeInput.value + "px";
  const radius = borderRadiusInput.value + "px";

  // DOM Manipulation
  previewBox.style.backgroundColor = bg;
  previewBox.style.color = text;
  previewBox.style.fontFamily = font;
  previewBox.style.fontSize = size;
  previewBox.style.borderRadius = radius;

  document.getElementById("fontSizeVal").textContent = fontSizeInput.value;
  document.getElementById("radiusVal").textContent = borderRadiusInput.value;
  document.getElementById("cssOutput").textContent =
    `Current CSS -> background: ${bg}; color: ${text}; font-size: ${size}; border-radius: ${radius};`;
}

if (bgColorInput) {
  bgColorInput.addEventListener("input", updatePreview);
  textColorInput.addEventListener("input", updatePreview);
  fontFamilySelect.addEventListener("change", updatePreview);
  fontSizeInput.addEventListener("input", updatePreview);
  borderRadiusInput.addEventListener("input", updatePreview);

  // Dark Mode Toggle Feature
  darkModeBtn.addEventListener("click", () => {
    bgColorInput.value = "#0f172a";
    textColorInput.value = "#f8fafc";
    updatePreview();
  });

  // Reset Feature
  resetBtn.addEventListener("click", () => {
    bgColorInput.value = "#ffffff";
    textColorInput.value = "#111111";
    fontFamilySelect.value = "Arial, sans-serif";
    fontSizeInput.value = 16;
    borderRadiusInput.value = 8;
    updatePreview();
  });

  updatePreview();
}

// Feature 5: Apply Preset Theme on presets.html
function applyPageTheme(bgColor, textColor) {
  document.body.style.backgroundColor = bgColor;
  document.body.style.color = textColor;
}

// Feature 6: Form Validation on contact.html
const feedbackForm = document.getElementById("feedbackForm");
if (feedbackForm) {
  feedbackForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let isValid = true;

    const name = document.getElementById("userName").value.trim();
    const email = document.getElementById("userEmail").value.trim();
    const message = document.getElementById("message").value.trim();

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("msgError").textContent = "";
    document.getElementById("formSuccess").textContent = "";

    if (name.length < 3) {
      document.getElementById("nameError").textContent = "Name must be at least 3 characters.";
      isValid = false;
    }

    if (!email.includes("@") || !email.includes(".")) {
      document.getElementById("emailError").textContent = "Please enter a valid email address.";
      isValid = false;
    }

    if (message.length < 10) {
      document.getElementById("msgError").textContent = "Feedback must be at least 10 characters long.";
      isValid = false;
    }

    if (isValid) {
      document.getElementById("formSuccess").textContent =
        `Thank you, ${name}! Your theme feedback has been recorded.`;
      feedbackForm.reset();
    }
  });
}

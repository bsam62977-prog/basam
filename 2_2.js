
const inputs = document.querySelectorAll(".code-inputs input");
const form = document.getElementById("otp-form");

// تركيز تلقائي عند الفتح
window.addEventListener("load", () => inputs[0].focus());

inputs.forEach((input, index) => {
  input.addEventListener("input", (e) => {
    // قبول الأرقام فقط
    input.value = input.value.replace(/[^0-9]/g, "");

    // الانتقال للأمام
    if (input.value.length === 1 && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });

  input.addEventListener("keydown", (e) => {
    // الرجوع للخلف عند الحذف
    if (e.key === "Backspace" && input.value.length === 0 && index > 0) {
      inputs[index - 1].focus();
    }
  });
});

form.addEventListener("submit", (e) => {
  let isComplete = true;
  inputs.forEach((input) => {
    if (input.value === "") {
      isComplete = false;
      input.classList.add("error");
      // حذف التنبيه الأحمر بعد ثانية
      setTimeout(() => input.classList.remove("error"), 1000);
    }
  });

  if (!isComplete) {
    e.preventDefault();
  }
});

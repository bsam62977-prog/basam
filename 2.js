// --- 1. تعريف المتغيرات العامة ---
const adminInp = document.getElementById("admin-input");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const modal = document.getElementById("signupModal");
const signupLink = document.querySelector(".signup-link a");
const closeBtn = document.getElementById("closeModal");
const progressBar = document.getElementById("progressBar");
const steps = document.querySelectorAll(".step-num");
const confirmExitModal = document.getElementById("confirmExitModal");
const confirmExitBtn = document.getElementById("confirmExit");
const cancelExitBtn = document.getElementById("cancelExit");
const adminInput = document.getElementById("admin-input");
const ADMIN_SECRET = "1234";
const modalContent = document.querySelector(".modal-content");
const resendButton = document.getElementById("resendBtn");
const passInput = document.getElementById("signup-pass");
const confirmInput = document.getElementById("confirm-pass");
const otpInputs = document.querySelectorAll(".otp-input");

// متغيرات التحكم في الخطوات والوقت
let currentStep = 1;
let countdown;
let timeLeft = 59;

// --- 2. وظيفة تبديل التبويبات (عميل / صاحب متجر) ---
function switchTab(role) {
  const title = document.getElementById("login-title");
  const adminField = document.getElementById("admin-code");
  const customerTab = document.getElementById("customerTab");
  const adminTab = document.getElementById("adminTab");

  // تبديل نشاط الأزرار
  customerTab.classList.remove("active");
  adminTab.classList.remove("active");

  if (role === "admin") {
    adminTab.classList.add("active");
    title.innerText = "دخول الإدارة";

    // إظهار الحقل مع الأنميشن
    adminField.style.display = "block";
    setTimeout(() => {
      adminField.classList.add("show");
    }, 10); // تأخير بسيط جداً لتفعيل الترانزيشن
  } else {
    customerTab.classList.add("active");
    title.innerText = "مرحباً بك مجدداً";

    // إخفاء الحقل
    adminField.classList.remove("show");
    setTimeout(() => {
      adminField.style.display = "none";
    }, 400); // إخفاء بعد انتهاء الأنميشن
  }

  // إضافة سطر المسح عند التبديل
  loginForm.reset();
}
// --- 3. وظائف التحكم في شريط التقدم ومسح البيانات ---
function updateProgress() {
  // تحديث طول شريط التقدم
  const progressPercent = ((currentStep - 1) / (steps.length - 1)) * 100;
  if (progressBar) progressBar.style.width = progressPercent + "%";

  steps.forEach((step, index) => {
    const stepNumber = index + 1;

    // تنظيف الكلاسات والمحتوى أولاً
    step.classList.remove("active", "current-step");
    step.innerHTML = stepNumber; // إعادة الرقم الأصلي مؤقتاً

    if (stepNumber < currentStep) {
      // خطوات مكتملة: تلوين + علامة صح
      step.classList.add("active");
      step.innerHTML = "✓";
      step.style.fontSize = "1.2rem";
    } else if (stepNumber === currentStep) {
      // الخطوة الحالية: نبض فقط
      step.classList.add("current-step");
      step.style.fontSize = "0.9rem";
    }
  });
}
function resetSignupForm() {
  if (signupForm) signupForm.reset();
  currentStep = 1;
  clearInterval(countdown); // إيقاف العداد عند إغلاق النافذة

  document
    .querySelectorAll(".form-step")
    .forEach((step) => step.classList.remove("step-active"));
  const firstStep = document.getElementById("step-1");
  if (firstStep) firstStep.classList.add("step-active");

  // إعادة تعيين ألوان حواف كلمة السر
  document.getElementById("signup-pass").style.borderColor =
    "rgba(212, 175, 55, 0.3)";
  document.getElementById("confirm-pass").style.borderColor =
    "rgba(212, 175, 55, 0.3)";

  updateProgress();
}

// --- منطق أزرار "التالي" مع قيود الإدخال لجميع الخطوات ---
document.querySelectorAll(".next-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    // فحص الخطوة 1: الاسم واللقب
    if (currentStep === 1) {
      const fName = document.getElementById("first-name").value;
      const lName = document.getElementById("last-name").value;
      if (fName.trim() === "" || lName.trim() === "") {
        showLuxuryAlert("يرجى إدخال الاسم الأول واللقب للمتابعة.", "error");

        return;
      }
    }

    // فحص الخطوة 2: العمر والجنس (جديد)

    if (currentStep === 2) {
      const age = document.getElementById("user-age").value;
      const gender = document.getElementById("user-gender").value; // سيقرأ القيمة من الحقل المخفي الذي تحدثه دالة selectGender

      if (age.trim() === "") {
        showLuxuryAlert("⚠️ يرجى إدخال العمر.", "error");
        return;
      }
      if (gender === "") {
        // إذا لم يضغط المستخدم على أي مربع
        showLuxuryAlert("⚠️ يرجى اختيار الجنس.", "error");
        return;
      }
    }

    // فحص الخطوة 3: كلمة السر وتأكيدها
    if (currentStep === 3) {
      const pass = document.getElementById("signup-pass").value;
      const confirmPass = document.getElementById("confirm-pass").value;
      if (pass === "") {
        showLuxuryAlert("⚠️ يرجى تعيين كلمة مرور.", "error");
        return;
      }
      if (pass !== confirmPass) {
        showLuxuryAlert("❌ كلمات المرور غير متطابقة!", "error");
        return;
      }
    }

    // فحص الخطوة 4: رقم الهاتف (جديد)
    if (currentStep === 4) {
      const phone = document.getElementById("user-phone").value;
      // التحقق من طول الرقم (مثلاً 10 أرقام)
      if (phone.trim() === "" || phone.length < 9) {
        showLuxuryAlert(
          "⚠️ يرجى إدخال رقم هاتف صحيح (9 أرقام على الأقل).",
          "error",
        );
        return;
      }
    }

    // الانتقال للخطوة التالية إذا اجتاز الفحوصات
    if (currentStep < 5) {
      document
        .getElementById(`step-${currentStep}`)
        .classList.remove("step-active");
      currentStep++;
      document
        .getElementById(`step-${currentStep}`)
        .classList.add("step-active");

      // السطر السحري: إعادة التمرير لأعلى محتوى النافذة المنبثقة
      if (modalContent) {
        modalContent.scrollTo({
          top: 0,
          behavior: "smooth", // حركة انسيابية فخمة بدل القفز المفاجئ
        });
      }

      updateProgress();
      if (currentStep === 5) startTimer();
    }
  });
});

// --- فحص الخطوة 5: عند الضغط على إتمام التسجيل (Submit) ---
// --- 8. إرسال نموذج إنشاء الحساب (التحقق النهائي من الخطوة 5) ---

document.querySelectorAll(".back-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (currentStep > 1) {
      document
        .getElementById(`step-${currentStep}`)
        .classList.remove("step-active");
      currentStep--;
      document
        .getElementById(`step-${currentStep}`)
        .classList.add("step-active");
      updateProgress();
      if (currentStep < 5) clearInterval(countdown); // إيقاف العداد إذا رجع للملف الشخصي
    }
  });
});

// --- 5. نظام العداد (OTP Timer) المطور ---
function startTimer() {
  const timerElement = document.getElementById("timer");
  const resendBtn = document.getElementById("resendBtn");

  // فحص إضافي للتأكد من وجود العناصر في الصفحة
  if (!timerElement || !resendBtn) return;

  clearInterval(countdown); // تنظيف أي عداد سابق
  timeLeft = 59; // إعادة تعيين الوقت لـ 59 ثانية

  resendBtn.disabled = true;
  resendBtn.classList.remove("active");
  resendBtn.style.cursor = "not-allowed"; // شكل الماوس غير متاح

  countdown = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(countdown);
      resendBtn.disabled = false;
      resendBtn.classList.add("active");
      resendBtn.style.cursor = "pointer"; // تغيير الماوس ليد (متاح)
      timerElement.innerText = "جاهز";
    } else {
      let seconds = timeLeft < 10 ? "0" + timeLeft : timeLeft;
      timerElement.innerText = `00:${seconds}`;
      timeLeft--;
    }
  }, 1000);
}

// --- إضافة منطق الضغط على زر إعادة الإرسال ---
if (resendButton) {
  resendButton.addEventListener("click", () => {
    if (!resendButton.disabled) {
      showLuxuryAlert("تم إعادة إرسال الرمز بنجاح", "success");
      startTimer(); // إعادة تشغيل العداد من جديد
    }
  });
}
// --- 6. قيود الإدخال والتحقق الفوري ---

// منع الحروف في حقول الأرقام
// اجعلها هكذا فقط لأن الجنس أصبح يدار بدالة مستقلة
["user-age", "user-phone"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("input", function () {
      this.value = this.value.replace(/[^0-9]/g, "");
    });
  }
});
// التحقق الفوري من تطابق كلمة السر (تغيير لون الحواف)

function checkMatch() {
  if (confirmInput.value === "") {
    confirmInput.style.borderColor = "rgba(212, 175, 55, 0.3)";
  } else if (passInput.value === confirmInput.value) {
    confirmInput.style.borderColor = "#2ecc71"; // أخضر
  } else {
    confirmInput.style.borderColor = "#ff4d4d"; // أحمر
  }
}
passInput.addEventListener("input", checkMatch);
confirmInput.addEventListener("input", checkMatch);

// تنقل مربعات OTP تلقائياً
otpInputs.forEach((input, index) => {
  // عند الكتابة: انتقل للأمام
  input.required = true;
  // عند الضغط على Backspace: ارجع للخلف
  input.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && e.target.value === "" && index > 0) {
      otpInputs[index - 1].focus();
      otpInputs[index - 1].value = ""; // مسح القيمة السابقة أيضاً لسرعة التعديل
    }
  });

  // تحسين: تحديد النص عند الضغط لسهولة التغيير
  input.addEventListener("click", () => input.select());

  // يخبر الهاتف أن هذا الحقل مخصص لرمز التحقق القادم في SMS
  if (index === 0) {
    input.autocomplete = "one-time-code";
  }
});

otpInputs.forEach((input) => {
  input.addEventListener("input", () => {
    if (input.value.length > 0) {
      input.classList.remove("input-error");
    }
  });
});

// --- 7. فتح وإغلاق النوافذ ---
signupLink.onclick = (e) => {
  e.preventDefault();
  modal.style.display = "flex";
  updateProgress(); // هذا السطر سيجعل الدائرة رقم 1 تنبض فوراً عند الفتح
};

signupForm.onsubmit = (e) => {
  e.preventDefault();

  const otpInputs = document.querySelectorAll(".otp-input");
  let hasError = false;

  otpInputs.forEach((input) => {
    // إذا كان المربع فارغاً
    if (input.value.trim() === "") {
      hasError = true;

      // 1. إزالة الكلاس أولاً لإعادة ضبط الأنميشن
      input.classList.remove("input-error");

      // 2. إجبار المتصفح على "إعادة القراءة" (Reflow) لكي يعمل الاهتزاز مرة أخرى
      void input.offsetWidth;

      // 3. إضافة الكلاس من جديد ليحدث الاهتزاز
      input.classList.add("input-error");
    } else {
      // إذا كان المربع ممتلئاً، نزيل اللون الأحمر
      input.classList.remove("input-error");
    }
  });

  // إذا وجدنا أي خطأ، نتوقف هنا ولا نكمل التسجيل
  if (hasError) {
    // اختيار أول مربع فارغ ووضعه في حالة تركيز (Focus)
    const firstEmpty = Array.from(otpInputs).find((i) => i.value === "");
    if (firstEmpty) firstEmpty.focus();
    return;
  }

  // إذا كانت كل المربعات ممتلئة (النجاح)
  showLuxuryAlert("تم التحقق بنجاح! مرحباً بك في قائمة النخبة.", "success");
  setTimeout(() => {
    modal.style.display = "none";
    resetSignupForm();
  }, 2000);
};

function resetAllInputs() {
  // تفريغ كافة النماذج الموجودة
  if (loginForm) loginForm.reset();
  if (signupForm) signupForm.reset();
  // إعادة تعيين اختيار الجنس يدوياً
  document
    .querySelectorAll(".gender-box")
    .forEach((box) => box.classList.remove("selected"));
  if (document.getElementById("user-gender"))
    document.getElementById("user-gender").value = "";

  // إعادة شريط التقدم للبداية
  currentStep = 1;
  updateProgress();
}

// وظيفة فحص الحاجة لإظهار التأكيد
// زر إغلاق نافذة إنشاء حساب (X)
document.getElementById("closeModal").onclick = function () {
  const firstName = document.getElementById("first-name").value;
  // إذا كان هناك بيانات أو تجاوز الخطوة الأولى، اظهر نافذة التأكيد
  if (currentStep > 1 || firstName.trim() !== "") {
    document.getElementById("confirmExitModal").style.display = "flex";
  } else {
    document.getElementById("signupModal").style.display = "none";
    resetAllInputs(); // دالة التنظيف
  }
};

// إغلاق كل شيء وتنظيف البيانات
function closeEverything() {
  modal.style.display = "none";
  confirmExitModal.style.display = "none";
  resetSignupForm();
}

// زر "نعم، أغلق" داخل نافذة التأكيد

function showLuxuryAlert(message, type = "error") {
  const container = document.getElementById("notification-container");

  // إنشاء عنصر التنبيه
  const toast = document.createElement("div");
  toast.className = `luxury-toast ${type}`;
  toast.innerText = message;

  container.appendChild(toast);

  // حذف العنصر من الـ DOM بعد انتهاء الأنميشن (3 ثوانٍ)
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

if (adminInput) {
  adminInput.addEventListener("input", function () {
    const val = this.value.trim();

    if (val === "") {
      this.classList.remove("input-error", "input-success");
      return;
    }

    if (val === ADMIN_SECRET) {
      this.classList.add("input-success");
      this.classList.remove("input-error");
      showLuxuryAlert("رمز الإدارة صحيح ✅", "success");
    } else if (val.length >= 4) {
      this.classList.add("input-error");
      this.classList.remove("input-success");
      // اهتزاز عند الخطأ
      this.classList.remove("input-error");
      void this.offsetWidth;
      this.classList.add("input-error");
    } else {
      this.classList.remove("input-success", "input-error");
    }
  });
}

// تأكد من استخدام l الصغيرة هنا
loginForm.onsubmit = (e) => {
  e.preventDefault();

  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerText;

  // 1. بدء تأثير التحميل
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner"></span> جاري التحقق...';

  // تأكد أن هذا الـ ID موجود في الـ HTML لديك
  const isAdminTab = document
    .getElementById("adminTab")
    .classList.contains("active");

  // دالة لإعادة الزر لحالته الأصلية (تعريفها داخل أو خارج)
  const resetBtn = () => {
    submitBtn.disabled = false;
    submitBtn.innerText = originalText;
  };

  setTimeout(() => {
    if (isAdminTab) {
      // منطق صاحب المتجر
      const adminInpValue = document.getElementById("admin-input").value;
      if (adminInpValue === ADMIN_SECRET) {
        showLuxuryAlert("تم التحقق بنجاح.. مرحباً بك أيها المدير", "success");
        setTimeout(() => {
          window.location.href = "3.html";
        }, 1000);
      } else {
        showLuxuryAlert("رمز التحقق خطأ!", "error");
        resetBtn();
      }
    } else {
      // منطق العميل
      showLuxuryAlert("تم تسجيل الدخول بنجاح.. جاري نقلك للمتجر", "success");
      setTimeout(() => {
        window.location.href = "4.html";
      }, 1000);
    }
  }, 2000);
};

function selectGender(gender) {
  // 1. إزالة كلاس الاختيار من جميع المربعات
  document.querySelectorAll(".gender-box").forEach((box) => {
    box.classList.remove("selected");
  });

  // 2. إضافة كلاس الاختيار للمربع الذي تم الضغط عليه
  const selectedBox = document.querySelector(
    `.gender-box[data-value="${gender}"]`,
  );
  if (selectedBox) {
    selectedBox.classList.add("selected");
  }

  // 3. تحديث قيمة الحقل المخفي لكي يتم إرسالها مع النموذج
  document.getElementById("user-gender").value = gender;

  // اختياري: إخفاء رسالة الخطأ إذا كان هناك تنبيه سابق
  selectedBox.classList.remove("input-error");
}

window.onclick = (event) => {
  // إذا ضغط خارج نافذة إنشاء الحساب
  if (event.target === modal) {
    // نتحقق إذا كان هناك بيانات لإظهار تنبيه المغادرة
    const firstName = document.getElementById("first-name").value;
    if (currentStep > 1 || firstName.trim() !== "") {
      confirmExitModal.style.display = "flex";
    } else {
      modal.style.display = "none";
      resetAllInputs();
    }
  }

  // إذا ضغط خارج نافذة التأكيد نفسها (إغلاق التنبيه فقط)
  if (event.target === confirmExitModal) {
    confirmExitModal.style.display = "none";
  }

  // تم حذف فحص forgotModal من هنا لعدم وجوده في الـ HTML
};

// زر "أغلق" (تأكيد الخروج النهاري)
document.getElementById("confirmExit").onclick = () => {
  // 1. إخفاء النوافذ
  document.getElementById("confirmExitModal").style.display = "none";
  document.getElementById("signupModal").style.display = "none";

  // 2. إعادة تصفير المتغير البرمجي للخطوات
  currentStep = 1;

  // 3. إعادة ضبط الواجهة (إخفاء الخطوة 2 وإظهار الخطوة 1)
  document.querySelectorAll(".form-step").forEach((step) => {
    step.classList.remove("step-active");
  });
  document.getElementById("step-1").classList.add("step-active");

  // 4. تحديث شريط التقدم ليعود للصفر
  updateProgress();

  // 5. مسح الحقول (النصيحة السابقة)
  resetAllInputs();
};

// زر "إلغاء" (البقاء في الصفحة)
document.getElementById("cancelExit").onclick = () => {
  document.getElementById("confirmExitModal").style.display = "none";
};

document.getElementById("openSignup").onclick = () => {
  resetAllInputs(); // تنظيف كل شيء قبل الفتح
  signupModal.style.display = "flex";
};

// زر "إلغاء" (البقاء في الصفحة)
if (cancelExitBtn) {
  cancelExitBtn.onclick = () => {
    confirmExitModal.style.display = "none";
  };
}

// زر "أغلق" (تأكيد الخروج النهائي)
if (confirmExitBtn) {
  confirmExitBtn.onclick = () => {
    confirmExitModal.style.display = "none";
    modal.style.display = "none";
    resetSignupForm(); // تنظيف البيانات والعودة للخطوة 1
  };
}

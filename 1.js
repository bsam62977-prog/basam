// تعريف العناصر
const langBtn = document.getElementById("langBtn");
const loginBtn = document.getElementById("loginBtn");
const termsCheck = document.getElementById("termsCheck");
const privacyCheck = document.getElementById("privacyCheck");



function showMessage() {
  document.getElementById("welcomeMessage").style.display = "block";
}
function closeMessage() {
  document.getElementById("welcomeMessage").style.display = "none";
}




// النصوص المترجمة
const translations = {
  ar: {
    brand: "LUXURY WATCHES",
    welcome: "مرحباً بكم في عالم الأناقة والدقة اللامتناهية",
    login: "تسجيل الدخول",
    terms: "أوافق على شروط الاستخدام",
    privacy: "أوافق على سياسة الخصوصية",
    dir: "rtl",
  },
  en: {
    brand: "LUXURY WATCHES",
    welcome: "Welcome to the world of elegance and infinite precision",
    login: "Login",
    terms: "I agree to the Terms of Use",
    privacy: "I agree to the Privacy Policy",
    dir: "ltr",
  },
};

let currentLang = "ar";

// 1. تبديل اللغة
langBtn.addEventListener("click", () => {
  currentLang = currentLang === "ar" ? "en" : "ar";

  // تحديث واجهة الزر
  langBtn.innerText = currentLang === "ar" ? "EN" : "AR";

  // تحديث المحتوى
  const data = translations[currentLang];
  document.getElementById("welcomeText").innerText = data.welcome;
  document.getElementById("loginBtn").innerText = data.login;
  document.getElementById("termsLabel").innerText = data.terms;
  document.getElementById("privacyLabel").innerText = data.privacy;

  // تغيير اتجاه الصفحة
  document.documentElement.dir = data.dir;
  document.documentElement.lang = currentLang;
});

// 2. التحقق من الشروط لتفعيل الزر
const validateChecks = () => {
  loginBtn.disabled = !(termsCheck.checked && privacyCheck.checked);
};

termsCheck.addEventListener("change", validateChecks);
privacyCheck.addEventListener("change", validateChecks);








loginBtn.addEventListener("click", () => {
    // 1. إظهار رسالة الترحيب
    showMessage(); 
    
    // 2. إضافة السبنر وتغيير النص (استخدمنا innerHTML ليعمل كود الـ span)
    loginBtn.innerHTML = '<span class="spinner"></span> جاري التسجيل...';
    
    // 3. تعطيل الزر مؤقتاً
    loginBtn.disabled = true;
    
    setTimeout(() => {
        loginBtn.disabled = false;
        // إعادة النص الأصلي عند الانتهاء (اختياري قبل التحويل)
        loginBtn.innerHTML = currentLang === "ar" ? "تسجيل الدخول" : "Login";
        window.location.href = "2.html";
    }, 2000);
});


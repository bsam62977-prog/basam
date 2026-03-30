document.addEventListener("DOMContentLoaded", () => {
  const continueBtn = document.getElementById("btn-continue");

  /* =========================================
     1. وظيفة زر المتابعة (Navigation)
     ========================================= */
  continueBtn.addEventListener("click", () => {
    // توجيه المستخدم لصفحة تسجيل الدخول (2.html) لإتمام الدخول
    window.location.href = "2.html";
  });

  /* =========================================
     2. تأثير النبض البصري للزر (Live Pulse)
     (يتفاعل الزر بعد انتهاء أنيميشن الصح)
  ========================================= */
  setTimeout(() => {
    // إضافة توهج ذهبي قوي للزر
    continueBtn.style.boxShadow = "0 0 25px rgba(212, 175, 55, 0.7)";
    
    // بعد فترة وجيزة، يعود التوهج للوضع الطبيعي (إحساس النبض)
    setTimeout(() => {
      continueBtn.style.boxShadow = "0 0 10px rgba(212, 175, 55, 0.3)";
    }, 400);
  }, 1600); // يبدأ بعد ثانية ونصف تقريباً ليتزامن مع نهاية الأنميشن البصري
});


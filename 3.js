function updateDashboardStats() {
  // 1. جلب الساعات من الذاكرة
  let watches = JSON.parse(localStorage.getItem("luxury_watches")) || [];

  // حساب إجمالي المبيعات الحقيقي بجمع أسعار كل الساعات
  let totalSalesSum = watches.reduce(
    (sum, watch) => sum + Number(watch.price),
    0,
  );

  const totalSales = document.getElementById("totalSales");
  if (totalSales) {
    totalSales.innerText = "$" + totalSalesSum.toLocaleString();
  }

  // تحديث عدد المنتجات
  const totalProducts = document.getElementById("totalProducts");
  if (totalProducts) totalProducts.innerText = watches.length;

  // 4. تحديث عدد العملاء (رقم عشوائي ليعطي طابعاً واقعياً)
  const totalUsers = document.getElementById("totalUsers");
  if (totalUsers) totalUsers.innerText = watches.length * 5 + 12;
}
// دالة إغلاق النافذة (الإلغاء)
function closeConfirmModal() {
  const modal = document.getElementById("custom-confirm");
  if (modal) {
    // نستخدم هاتين الطريقتين معاً لضمان الاختفاء التام
    modal.classList.remove("active");
    modal.style.display = "none";
  }
  indexToDelete = null; // تصفير المؤشر
}

document.addEventListener("DOMContentLoaded", () => {
  // --- كود إضافة منتج جديد (نسخة محسنة لعلاج الصور والقيود) ---
  const addWatchForm = document.getElementById("addWatchForm");

  if (addWatchForm) {
    addWatchForm.addEventListener("submit", function (e) {
      e.preventDefault(); // منع الإرسال التلقائي

      // جلب القيم بالـ ID لضمان الدقة
      const nameValue = document.getElementById("newName").value;
      const brandValue = document.getElementById("newBrand").value;
      const priceValue = document.getElementById("newPrice").value;
      const fileInput = document.getElementById("watchImage");

      // سطر الفحص - سيظهر في "Consle" المتصفح
      console.log("البيانات المستلمة:", { nameValue, brandValue, priceValue });

      if (!nameValue || !brandValue || !priceValue) {
        alert("برجاء التأكد من ملء جميع الحقول!");
        return;
      }

      // التحقق الإضافي: تأكد أن المستخدم اختار ملفاً
      if (fileInput.files.length > 0) {
        const reader = new FileReader();
        reader.onloadend = function () {
          // الصورة أصبحت جاهزة كـ Base64
          const base64Image = reader.result;
          const brand = document.getElementById("newBrand").value;

          const price = document.getElementById("newPrice").value;

          // 3. تجهيز بيانات الساعة بالصورة الحقيقية
          const watchData = {
            id: Date.now(), // معرف فريد
            name: nameValue,
            brand: brand,
            price: parseFloat(price), // تنسيق السعر
            image: base64Image, // نضع كود الصورة الحقيقي هنا
          };
          // 4. الحفظ والتحديث (لن يحدث هذا إلا إذا نجحت قراءة الصورة)
          saveWatchToLocal(watchData); // حفظ في LocalStorage
          // تحديث الجدول فوراً إذا كانت الدوال موجودة
          if (typeof displayInventory === "function") displayInventory();
          if (typeof updateDashboardStats === "function")
            updateDashboardStats();
          // 5. مسح الحقول وإظهار النجاح
          addWatchForm.reset();
          showToast("تمت الإضافة ✨");

          // هنا فقط نضع كود الحفظ والرسالة
          console.log("تمت قراءة الصورة بنجاح");
          // ... كود الحفظ ...
        };
        reader.readAsDataURL(fileInput.files[0]);
      }
      const btnNo = document.getElementById("confirm-no");
      const btnYes = document.getElementById("confirm-yes");

      if (btnNo) {
        // نستخدم onclick مباشرة لضمان عدم تكرار الأحداث
        btnNo.onclick = function (e) {
          e.preventDefault(); // منع أي سلوك افتراضي للزر
          closeConfirmModal();
        };
      }

      if (btnYes) {
        btnYes.onclick = function () {
          if (indexToDelete !== null) {
            let watches =
              JSON.parse(localStorage.getItem("luxury_watches")) || [];
            watches.splice(indexToDelete, 1);
            localStorage.setItem("luxury_watches", JSON.stringify(watches));

            displayInventory();
            updateDashboardStats();
            showToast("تم حذف المنتج بنجاح ✨");

            closeConfirmModal(); // إغلاق وفتح الشاشة بعد الحذف
          }
        };
      }
    });
  }
});

function showToast(message) {
  // 1. الوصول للحاوية (تأكد أنك أضفتها في الـ HTML)
  const container = document.getElementById("notification-container");
  if (!container) return;

  // 2. إنشاء عنصر التنبيه
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
        <i class="fas fa-check-circle" style="color: #d4af37;"></i>
        <span>${message}</span>
    `;

  // 3. إضافة التنبيه للشاشة
  container.appendChild(toast);

  // 4. إخفاؤه تلقائياً بعد 3 ثوانٍ مع حركة ناعمة
  setTimeout(() => {
    toast.style.animation = "fadeOut 0.5s ease forwards";
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}
function saveWatchToLocal(watch) {
  let watches = JSON.parse(localStorage.getItem("luxury_watches")) || [];
  watches.push(watch);
  localStorage.setItem("luxury_watches", JSON.stringify(watches));
}

// 2. التنقل بين الأقسام
function showSection(sectionId) {
  const sections = document.querySelectorAll(".admin-section");
  sections.forEach((section) => {
    section.style.display = "none";
  });

  const activeSection = document.getElementById(sectionId);
  if (activeSection) {
    activeSection.style.display = "block";
    activeSection.style.animation = "fadeIn 0.4s ease";
  }

  const menuItems = document.querySelectorAll(".menu-item");
  menuItems.forEach((item) => item.classList.remove("active"));

  const targetLink = document.querySelector(
    `[onclick="showSection('${sectionId}')"]`,
  );
  if (targetLink) targetLink.classList.add("active");
}

// 4. عرض المنتجات في جدول الإدارة
function displayInventory() {
  // 1. نجلب البيانات أولاً لكي نعرف ماذا سنعرض
  let allWatches = JSON.parse(localStorage.getItem("luxury_watches")) || [];

  // 2. نحدد "جسم الجدول" باستخدام السطر الجديد الخاص بك
  const tableBody = document.getElementById("inventory-body");

  // 3. نتأكد أن الجدول موجود فعلاً قبل أن نبدأ العمل
  if (!tableBody) return;

  const brand = document.getElementById("newBrand").value;

  // 4. نحدث إحصائية عدد المنتجات (الآن المتصفح يعرف قيمة allWatches)
  const totalProducts = document.getElementById("totalProducts");
  if (totalProducts) totalProducts.innerText = allWatches.length;

  // 5. نمسح محتوى الجدول القديم لنضع الجديد
  tableBody.innerHTML = "";

  allWatches.forEach((watch, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td><img src="${watch.image}" class="table-img"></td>
            <td>${watch.name}</td>
            <td>${watch.brand}</td>
            <td class="gold-text">$${Number(watch.price).toLocaleString()}</td>

    <td>
    <button class="btn-edit" onclick="openEditPage(${index})">
        <i class="fas fa-edit"></i> تعديل
    </button>
    
    <button class="btn-delete" onclick="deleteRow(${index})">
    <i class="fas fa-trash"></i> حذف
</button>

</td>
        `;

    row.innerHTML = `
        <td data-label=""><img src="${watch.image}" class="table-img"></td>
        <td data-label="">${watch.name}</td>
        <td data-label=""><span class="brand-badge">${watch.brand}</span></td>
        <td data-label="" class="gold-text">$${Number(watch.price).toLocaleString()}</td>
        <td data-label="">
            <button class="btn-edit" onclick="openEditPage(${index})">
                <i class="fas fa-edit"></i>
            </button>
            <button class="btn-delete" onclick="deleteRow(${index})">
                <i class="fas fa-trash"></i>
            </button>
        </td>
    `;

    tableBody.appendChild(row);
  });
}

function openEditPage(index) {
  let watches = JSON.parse(localStorage.getItem("luxury_watches")) || [];
  let watch = watches[index];

  showSection("edit-product-page");

  document.getElementById("edit-index").value = index;
  document.getElementById("edit-name").value = watch.name;
  document.getElementById("edit-brand").value = watch.brand;
  document.getElementById("edit-price").value = watch.price;
  document.getElementById("edit-image").value = watch.image;
}

function addWatchToTable(watch) {
  const tableBody = document.querySelector("table tbody");
  if (!tableBody) return;

  // جلب الـ Index الحالي للساعة ليتم استخدامه في أزرار التعديل والحذف
  let watches = JSON.parse(localStorage.getItem("luxury_watches")) || [];
  let index = watches.findIndex((w) => w.id === watch.id);

  const row = document.createElement("tr");
  row.innerHTML = `
        <td><img src="${watch.image}" class="table-img"></td>
        <td>${watch.name}</td>
        <td><span class="brand-badge">${watch.brand}</span></td>
        <td class="gold-text">$${watch.price}</td>
        <td>
            <button class="btn-edit" onclick="openEditPage(${index})">
                <i class="fas fa-edit"></i>
            </button>
            <button class="btn-delete" onclick="deleteRow(${index}, this)">
                <i class="fas fa-trash"></i>
            </button>
        </td>
    `;
  tableBody.appendChild(row);
}

function loadStlloredWatches() {
  const tableBody = document.querySelector("table tbody");
  if (!tableBody) return;
  tableBody.innerHTML = "";
  let watches = JSON.parse(localStorage.getItem("luxury_watches")) || [];
  watches.forEach((watch) => addWatchToTable(watch));
}

displayInventory();
updateDashboardStats();

document
  .getElementById("editWatchForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const index = document.getElementById("edit-index").value;
    const name = document.getElementById("edit-name").value;
    const brand = document.getElementById("edit-brand").value;
    const price = document.getElementById("edit-price").value;
    const image = document.getElementById("edit-image").value;

    let watches = JSON.parse(localStorage.getItem("luxury_watches")) || [];

    watches[index] = {
      id: watches[index].id, // Keep the original ID
      name: name,
      brand: brand,
      price: parseFloat(price) || 0,
      image: image,
    };

    localStorage.setItem("luxury_watches", JSON.stringify(watches));

    displayInventory();
    updateDashboardStats();
    showSection("manage-watches"); // Optional: show inventory after saving
    showToast("تم حفظ التعديلات بنجاح ✨");
  });

// برمجة أزرار النافذة المخصصة
document.getElementById("confirm-yes").addEventListener("click", () => {
  if (indexToDelete !== null) {
    let watches = JSON.parse(localStorage.getItem("luxury_watches")) || [];
    watches.splice(indexToDelete, 1);
    localStorage.setItem("luxury_watches", JSON.stringify(watches));

    // إغلاق النافذة وتحديث البيانات
    document.getElementById("custom-confirm").classList.remove("active");
    displayInventory();
    updateDashboardStats();
    showToast("تم إزالة القطعة بنجاح من المجموعة ✨");
    indexToDelete = null;
  }
});

document.getElementById("confirm-no").addEventListener("click", () => {
  document.getElementById("custom-confirm").classList.remove("active");
  indexToDelete = null;
});

// 1. متغير عالمي لحفظ رقم العنصر المراد حذفه
let indexToDelete = null;

window.onclick = function (event) {
  const modal = document.getElementById("custom-confirm");
  if (event.target == modal) {
    closeConfirmModal();
  }
};

function deleteRow(index) {
  indexToDelete = index;
  const modal = document.getElementById("custom-confirm");
  if (modal) {
    modal.style.display = "flex"; // إظهار الطبقة
    modal.classList.add("active"); // تفعيل التنسيق
  }
}

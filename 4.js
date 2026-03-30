console.log(localStorage);

// منع إغلاق القائمة المنسدلة عند الضغط على العناصر الفرعية
document
  .querySelectorAll(".dropdown-submenu .dropdown-toggle")
  .forEach(function (element) {
    element.addEventListener("click", function (e) {
      e.stopPropagation();
      e.preventDefault();

      let nextEl = this.nextElementSibling;
      if (nextEl && nextEl.classList.contains("dropdown-menu")) {
        // إغلاق أي قوائم مفتوحة في نفس المستوى
        this.parentElement.parentElement
          .querySelectorAll(".show")
          .forEach((el) => {
            if (el !== nextEl) el.classList.remove("show");
          });
        nextEl.classList.toggle("show");
      }
    });
  });

// رسالة نموذج الإرسال
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("تم إرسال رسالتك بنجاح! شكراً لتواصلك مع عالم الإكسسوارات.");
  this.reset();
});

// إغلاق القوائم عند اختيار "إكسسوارات" أو "خواتم" كما طلبت
document.querySelectorAll(".dropdown-item").forEach((item) => {
  item.addEventListener("click", function () {
    if (this.textContent === "إكسسوارات" || this.textContent === "خواتم") {
      const dropdown = bootstrap.Dropdown.getInstance(
        document.getElementById("prodDrop"),
      );
      if (dropdown) dropdown.hide();
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  // 1. معالجة القوائم الفرعية (Submenus)
  document
    .querySelectorAll(".dropdown-submenu .dropdown-toggle")
    .forEach(function (element) {
      element.addEventListener("click", function (e) {
        e.stopPropagation();
        e.preventDefault();

        let nextEl = this.nextElementSibling;
        if (nextEl && nextEl.classList.contains("dropdown-menu")) {
          nextEl.classList.toggle("show");
          this.classList.toggle("show");
        }
      });
    });

  // 2. إغلاق قائمة الموبايل بالكامل عند الضغط على أي رابط نهائي
  // نبحث عن أي رابط ليس لديه قائمة فرعية
  const navLinks = document.querySelectorAll(
    ".nav-link:not(.dropdown-toggle), .dropdown-item:not(.dropdown-toggle)",
  );
  const menuCollapse = document.getElementById("navbarNav");

  // استخدام Bootstrap Collapse Instance
  const bsCollapse = new bootstrap.Collapse(menuCollapse, { toggle: false });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992) {
        // فقط في الشاشات الصغيرة والمتوسطة
        bsCollapse.hide();
      }
    });
  });
});

// يوضع داخل حلقة الـ input
document.querySelector(".filter-btn.active")?.classList.remove("active");
document.querySelector('[data-filter="all"]')?.classList.add("active");

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    // 1. تغيير الزر النشط
    document.querySelector(".filter-btn.active").classList.remove("active");
    button.classList.add("active");

    // 2. تصفية المنتجات
    const filterValue = button.getAttribute("data-filter");
    const items = document.querySelectorAll(".product-item");

    items.forEach((item) => {
      if (filterValue === "all" || item.classList.contains(filterValue)) {
        item.style.display = "block";
        item.classList.add("show");
      } else {
        item.style.display = "none";
        item.classList.remove("show");
      }
    });
  });
});

// تأكد من وضع هذا الكود في ملف 4.JS
const searchInput = document.getElementById("searchInput");
const noResultsMsg = document.getElementById("no-results");
const allProducts = document.querySelectorAll(".product-item");

// --- وظيفة البحث الذكي ---
if (searchInput) {
  searchInput.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase().trim();
    let hasResults = false;

    allProducts.forEach((product) => {
      const title = product
        .querySelector(".card-title")
        .innerText.toLowerCase();
      const price = product.querySelector(".gold-text").innerText.toLowerCase();

      // فحص الاسم أو السعر
      if (title.includes(searchTerm) || price.includes(searchTerm)) {
        product.style.setProperty("display", "", "important");
        product.classList.add("show");
        hasResults = true;
      } else {
        product.style.setProperty("display", "none", "important");
        product.classList.remove("show");
      }
    });

    // إظهار أو إخفاء رسالة "لا توجد نتائج"
    if (noResultsMsg) {
      noResultsMsg.style.display =
        hasResults || searchTerm === "" ? "none" : "block";
    }
  });
}

// --- وظيفة أزرار الفلتر ---
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    // تغيير الزر النشط
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    this.classList.add("active");

    const filter = this.getAttribute("data-filter");
    let hasResults = false;

    allProducts.forEach((product) => {
      if (filter === "all" || product.classList.contains(filter)) {
        product.style.display = ""; // هذا يعيده لحالته الطبيعية كعمود (Column)
        product.classList.add("show");
      } else {
        product.style.setProperty("display", "none", "important");
        product.classList.remove("show");
      }
    });

    // تصفير مربع البحث عند الضغط على فلتر (اختياري لعدم التعارض)
    if (searchInput) searchInput.value = "";
    if (noResultsMsg) noResultsMsg.style.display = "none";
  });
});

// 1. تعريف المتغيرات والمصفوفات (مرة واحدة فقط)
let cart = JSON.parse(localStorage.getItem("myCart")) || [];

// 2. دالة إظهار الرسالة الجمالية (Toast)
function showToast(message) {
  const toast = document.getElementById("custom-toast");
  if (toast) {
    toast.innerText = message;
    toast.style.display = "block";
    setTimeout(() => {
      toast.style.display = "none";
    }, 2500);
  }
}

// 3. دالة فتح وإغلاق السلة (Toggle)
function toggleCart() {
  const sidebar = document.getElementById("cart-sidebar");
  if (sidebar) {
    // نستخدم toggle لإضافة الكلاس إذا كان غير موجود أو حذفه إذا كان موجوداً
    sidebar.classList.toggle("active");
  }
}

// 4. دالة تحديث واجهة السلة (UI)
function updateCartUI() {
  const list = document.getElementById("cart-items-list");
  const count = document.getElementById("cart-count");

  if (!list) return;
  list.innerHTML = "";

  cart.forEach((item, index) => {
    list.innerHTML += `
            <div class="d-flex align-items-center mb-3 border-bottom pb-2 text-white">
                <img src="${item.img}" width="50" height="50" style="object-fit: cover; border-radius: 5px;" class="me-2">
                <div class="flex-grow-1" style="font-size: 0.85rem;">
                    <div class="fw-bold">${item.name}</div>
                    <div class="gold-text">${item.price}</div>
                </div>
                <button onclick="removeFromCart(${index})" class="btn btn-sm text-danger"><i class="fas fa-trash"></i></button>
            </div>`;
  });

  if (count) count.innerText = cart.length;
  calculateTotal(); // أضف هذا السطر في نهاية الدالة
  localStorage.setItem("myCart", JSON.stringify(cart));
}

// 5. دالة الحذف من السلة
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

// 6. دالة إغلاق نافذة المواصفات (Modal)
function closeModal() {
  const modal = document.getElementById("product-modal");
  if (modal) {
    modal.classList.remove("active");
  }
}

// الكود الجديد الموحد (يدعم المنتجات القديمة والجديدة)
document.addEventListener("click", function (e) {
  // 1. منطق الإضافة للسلة (Cart)
  if (e.target.classList.contains("cart-btn")) {
    const card = e.target.closest(".product-card");
    const product = {
      id: Date.now(),
      name: card.querySelector(".card-title").innerText,
      price: card.querySelector(".gold-text").innerText,
      img: card.querySelector("img").src,
    };
    cart.push(product);
    updateCartUI();
    showToast("🛒 تم الإضافة للسلة بنجاح");
  }

  // 2. منطق المفضلة والقلب (Favorites)
  if (e.target.classList.contains("heart-btn")) {
    const productItem = e.target.closest(".product-item");
    productItem.classList.toggle("favorites");
    e.target.classList.toggle("text-danger");

    if (e.target.classList.contains("text-danger")) {
      showToast("❤️ تم الإضافة إلى المفضلة");
    } else {
      showToast("💔 تم الإزالة من المفضلة");
    }
  }

  // 3. منطق نافذة المواصفات (Modal)
  if (e.target.classList.contains("comment-btn")) {
    const card = e.target.closest(".product-card");
    const title = card.querySelector(".card-title").innerText;
    const price = card.querySelector(".gold-text").innerText;
    const imgSrc = card.querySelector("img").src;

    const modal = document.getElementById("product-modal");
    const modalBody = document.getElementById("modal-body-content");

    if (modal && modalBody) {
      modalBody.innerHTML = `
                <img src="${imgSrc}" class="img-fluid mb-3" style="max-height: 200px; border-radius: 10px;">
                <h3 style="color: #ffc107;">${title}</h3>
                <p>السعر: <span class="text-success">${price}</span></p>
                <p>ساعة فاخرة بضمان دولي، مقاومة للماء والخدش. تم بيع أكثر من 150 قطعة.</p>
                <button class="btn btn-warning w-100 mt-3" onclick="closeModal()">إغلاق</button>
            `;
      modal.classList.add("active");
    }
  }
});

// د. الفلترة الأساسية (لزر المفضلة، رجالي، نسائي)
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.onclick = function () {
    const filter = this.getAttribute("data-filter");
    allProducts.forEach((product) => {
      if (filter === "all" || product.classList.contains(filter)) {
        product.style.display = "";
      } else {
        product.style.setProperty("display", "none", "important");
      }
    });
  };
});

// إغلاق المودال عند النقر في الخارج
window.onclick = function (event) {
  const modal = document.getElementById("product-modal");
  if (event.target == modal) closeModal();
};

// تحديث السلة عند تحميل الصفحة
updateCartUI();

// دالة لحساب المجموع الكلي
function calculateTotal() {
  let total = 0;
  cart.forEach((item) => {
    // نستخرج الرقم من النص (مثلاً 500$ تصبح 500)
    let price = parseFloat(item.price.replace(/[^0-9.]/g, ""));
    total += price;
  });
  const totalElement = document.getElementById("cart-total");
  if (totalElement) totalElement.innerText = total + "$";
}

// دالة تأكيد الشراء
function checkout() {
  if (cart.length === 0) {
    showToast("⚠️ السلة فارغة حالياً!");
    return;
  }

  // إظهار رسالة نجاح
  showToast("✅ تم تأكيد طلبك بنجاح! شكراً لك.");

  // تصفير السلة
  cart = [];
  updateCartUI(); // سيقوم بتحديث الواجهة وحذف العناصر من الشاشة

  // إغلاق السلة بعد ثانية واحدة من التأكيد
  setTimeout(() => {
    toggleCart();
  }, 1500);
}

document.addEventListener("DOMContentLoaded", () => {
  displayWatchesToUser();
});

function displayWatchesToUser() {
  const grid = document.getElementById("watches-display-grid");

  // جلب البيانات التي قمت بتعديلها أو إضافتها من لوحة الإدارة
  let watches = JSON.parse(localStorage.getItem("luxury_watches")) || [];

  // إذا كانت القائمة فارغة، يمكنك وضع رسالة أو ساعات افتراضية
  if (watches.length === 0) {
    grid.innerHTML = "<p>نعتذر، لا توجد قطع متوفرة حالياً في المعرض.</p>";
    return;
  }

  grid.innerHTML = ""; // مسح المحتوى القديم

  watches.forEach((watch) => {
    // تصميم كرت الساعة (Product Card) ليكون فخماً كما تحب
    grid.innerHTML += `
            <div class="product-card">
                <div class="product-image">
                    <img src="${watch.image || "assets/default-watch.jpg"}" alt="${watch.name}">
                </div>
                <div class="product-info">
                    <span class="brand-tag">${watch.brand}</span>
                    <h3>${watch.name}</h3>
                    <p class="price-tag">$${parseFloat(watch.price).toLocaleString()}</p>
                    <button class="buy-btn" onclick="addToCart('${watch.name}')">إضافة للسلة</button>
                </div>
            </div>
        `;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const products = JSON.parse(localStorage.getItem("luxury_watches")) || [];
  const container = document.getElementById("product-container");

  if (products.length === 0) {
    container.innerHTML = "<p></p>";
    return;
  }

  products.forEach((product) => {
    const productDiv = document.createElement("div");
    // الكلاسات اللازمة لترتيب الشبكة وإمكانية الفلترة باسم الماركة
    productDiv.className =
      "col-xl-3 col-lg-4 col-sm-6 product-item " + (product.brand || "");

    productDiv.innerHTML = `
        <div class="product-card">
          <div class="card-img-wrapper">
            <img src="${product.image}" class="img-fluid card-img" alt="${product.name}" />
            <div class="card-overlay">
              <div class="overlay-icons">
                <i class="fas fa-heart heart-btn"></i>
                <i class="fas fa-shopping-cart cart-btn"></i>
                <i class="fas fa-comment comment-btn"></i>
              </div>
            </div>
          </div>
          <div class="card-body text-center p-3">
            <h5 class="card-title text-white">${product.name}</h5>
            <p class="gold-text fw-bold">${product.price}</p>
            <p class="gold-text fw-bold">${product.brand}</p>
          </div>
        </div>
    `;
    container.appendChild(productDiv);
  });
});

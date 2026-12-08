// ========================================
// ui.js — كل ما يرسم على الصفحة (DOM)
// ========================================
// 📌 هذه الدوال ترسم فقط، ولا تغيّر البيانات.
// 📌 شكل العناصر المطلوب (أسماء الكلاسات) موجود في guide.html
// 💡 استخدم el() من utils.js لتختصر الكود.
// 💡 يمكنك إضافة دوال أخرى إذا احتجت.
import { el, formatPrice } from "./utils.js";

// ✅ جاهز — العناصر من index.html
const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("errorBox");
const errorText = document.getElementById("errorText");
const categorySelect = document.getElementById("categorySelect");
const cartPanel = document.getElementById("cart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const checkoutBtn = document.getElementById("checkoutBtn");
const dialogContent = document.getElementById("dialogContent");
const toast = document.getElementById("toast");

// ========================================
// المرحلة 1 — عرض المنتجات
// ========================================

// TODO 1.3: أظهر دائرة التحميل إذا isLoading = true، وأخفها إذا false.
export function showLoading(isLoading) {}

// TODO 1.4: إذا كانت message فارغة ("") أخفِ صندوق الخطأ،
//           وإلا أظهره واكتب الرسالة في errorText.
export function showError(message) {}

// TODO 1.5: أنشئ بطاقة منتج واحد وأرجعها (الشكل في guide.html).
function createProductCard(product) {}

// TODO 1.6: ارسم كل المنتجات داخل productGrid (بدل القديمة)،
//           واكتب عددها في resultCount مثل: 194 products
//           وأظهر emptyState فقط إذا لا توجد منتجات.
export function renderProducts(products) {}

// ========================================
// المرحلة 2 — البحث والفلترة
// ========================================

// TODO 2.3: أضف <option> في categorySelect لكل تصنيف:
//           القيمة (value) هي slug، والنص هو name.
export function renderCategories(categories) {}

// ========================================
// المرحلة 3 — تفاصيل المنتج
// ========================================

// TODO 3.2: اعرض رسالة واحدة داخل dialogContent (مثل "Loading...").
//           تلميح: <p class="empty">
export function renderDetailsMessage(message) {}

// TODO 3.3: اعرض تفاصيل المنتج داخل dialogContent (الشكل في guide.html).
export function renderProductDetails(product) {}

// ========================================
// المرحلة 4 — السلة
// ========================================

// TODO 4.4: أنشئ عنصر <li> لمنتج واحد في السلة وأرجعه (الشكل في guide.html).
function createCartItem(item) {}

// TODO 4.5: ارسم السلة كاملة من كائن cart (من الكلاس Cart):
//   - العناصر داخل cartItems
//   - المجموع في cartTotal، وعدد القطع على cartCount
//   - رسالة cartEmpty تظهر فقط إذا كانت السلة فارغة
//   - زر checkoutBtn معطّل إذا كانت السلة فارغة
export function renderCart(cart) {}

// TODO 4.6: افتح لوحة السلة إذا isOpen = true وأغلقها إذا false.
//           تلميح: الكلاس open على cartPanel و overlay معاً.
export function toggleCart(isOpen) {}

// ========================================
// ✅ جاهز — رسالة Toast (نفس TaskFlow)
// ========================================
let hideTimer;

export function showToast(message, type = "success") {
  toast.textContent = message;
  toast.classList.toggle("error", type === "error");
  toast.classList.add("show");

  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

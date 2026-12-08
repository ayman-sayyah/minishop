// ========================================
// main.js — نقطة البداية: الحالة (state) + الأحداث (events)
// ========================================
//   المستخدم يفعل شيئاً  ->  غيّر البيانات  ->  ارسم من جديد
import { getProducts, getCategories, getProduct } from "./api.js";
import { filterProducts } from "./products.js";
import { Cart } from "./Cart.js";
import {
  showLoading,
  showError,
  renderProducts,
  renderCategories,
  renderDetailsMessage,
  renderProductDetails,
  renderCart,
  toggleCart,
  showToast,
} from "./ui.js";

// ✅ جاهز
const cart = new Cart();

// ✅ جاهز — ماذا يشاهد المستخدم الآن
const state = {
  products: [], // كل المنتجات من السيرفر
  category: "all",
  search: "",
  sort: "default",
};

// ✅ جاهز — العناصر
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const sortSelect = document.getElementById("sortSelect");
const productGrid = document.getElementById("productGrid");
const retryBtn = document.getElementById("retryBtn");
const cartBtn = document.getElementById("cartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const checkoutBtn = document.getElementById("checkoutBtn");
const dialog = document.getElementById("productDialog");
const closeDialogBtn = document.getElementById("closeDialogBtn");

// ✅ جاهز — يرسم المنتجات حسب الـ state الحالية
//    (في المرحلة 1 لم تكتب filterProducts بعد، فيعرض كل المنتجات)
function render() {
  const { category, search, sort } = state;
  const visible = filterProducts(state.products, { category, search, sort });
  renderProducts(visible ?? state.products);
}

// ========================================
// الدوال
// ========================================

// TODO 1.7: حمّل المنتجات:
//   - أخفِ أي خطأ قديم وأظهر دائرة التحميل
//   - اجلب المنتجات، واحفظها في state.products، ثم ارسم
//   - إذا فشل: أظهر رسالة خطأ واضحة للمستخدم
//   - في كل الأحوال: أخفِ دائرة التحميل
async function loadProducts() {}

// TODO 2.4: حمّل التصنيفات وارسمها.
//   إذا فشل: console.error فقط (المتجر يعمل بدون تصنيفات)
async function loadCategories() {}

// TODO 3.4: افتح نافذة التفاصيل:
//   - اعرض "Loading..." وافتح النافذة
//   - اجلب المنتج وارسم تفاصيله
//   - إذا فشل: اعرض رسالة خطأ داخل النافذة
async function openDetails(id) {}

// TODO 4.7: أضف المنتج للسلة، وارسم السلة، وأظهر toast:  🛒 Added "..."
function addToCart(product) {}

// ========================================
// الأحداث (Events)
// ========================================
// ⚠️ تذكير: dataset يرجع نصاً ("5")، والـ id في المنتجات رقم (5).

// ---------- المرحلة 1 ----------
// TODO 1.8: زر retryBtn يعيد تحميل المنتجات.

// ---------- المرحلة 2 ----------
// TODO 2.5: عند الكتابة في البحث، أو تغيير التصنيف، أو تغيير الترتيب:
//           حدّث القيمة في state ثم ارسم.

// ---------- المرحلة 3 ----------
// TODO 3.5: مستمع click واحد على productGrid (Event Delegation):
//           إذا كان data-action = "details" افتح تفاصيل المنتج.
//           (في المرحلة 4 ستضيف "add" لنفس المستمع)
//
// TODO 3.6: إغلاق النافذة: زر closeDialogBtn، والضغط خارج الصندوق الأبيض.

// ---------- المرحلة 4 ----------
// TODO 4.8: زر Add to cart: في البطاقات (data-action = "add" في مستمع productGrid)
//           وفي نافذة التفاصيل (أغلق النافذة أولاً ثم أضف).
//
// TODO 4.9: فتح السلة (cartBtn) وإغلاقها (closeCartBtn و overlay).
//
// TODO 4.10: مستمع click واحد على cartItems: increase / decrease / remove، ثم ارسم السلة.
//
// TODO 4.11: checkoutBtn: اسأل للتأكيد (confirm)، ثم أفرغ السلة، وارسمها، وأغلقها،
//            وأظهر toast شكر.

// ✅ جاهز — البداية
renderCart(cart); // السلة قد تكون محفوظة من قبل
loadCategories();
loadProducts();

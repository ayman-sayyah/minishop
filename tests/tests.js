// ========================================
// اختبارات تلقائية — لا تعدّل هذا الملف 🙏
// افتح tests.html لتشغيلها
// ========================================

export const STORAGE_KEY = "minishop-cart";

// ---------- أدوات صغيرة ----------
const show = (value) =>
  typeof value === "string" ? `"${value}"` : String(JSON.stringify(value));

function equal(actual, expected) {
  if (actual !== expected) {
    throw new Error(`المتوقع ${show(expected)} لكن الناتج ${show(actual)}`);
  }
}

function check(condition, message) {
  if (!condition) throw new Error(message);
}

function isArray(value) {
  check(Array.isArray(value), `المتوقع مصفوفة لكن الناتج ${show(value)}`);
}

const test = (name, run) => ({ name, run });

// منتجات وهمية للاختبار
const PRODUCTS = [
  { id: 1, title: "iPhone 9", price: 549, rating: 4.7, category: "smartphones", thumbnail: "a.jpg" },
  { id: 2, title: "Samsung Phone", price: 1249, rating: 4.1, category: "smartphones", thumbnail: "b.jpg" },
  { id: 3, title: "MacBook Pro", price: 1749, rating: 4.6, category: "laptops", thumbnail: "c.jpg" },
  { id: 4, title: "Red Lipstick", price: 12.99, rating: 4.9, category: "beauty", thumbnail: "d.jpg" },
];
const ids = (list) => list.map((p) => p.id).join(",");

async function newCart() {
  localStorage.removeItem(STORAGE_KEY);
  const { Cart } = await import("../js/Cart.js");
  return new Cart();
}

// ========================================
export const steps = [
  {
    step: 1,
    title: "utils.js — formatPrice",
    load: () => import("../js/utils.js"),
    tests: [
      test('formatPrice(9.5) ترجع "$9.50"', ({ formatPrice }) => {
        equal(formatPrice(9.5), "$9.50");
      }),
      test('formatPrice(12) ترجع "$12.00"', ({ formatPrice }) => {
        equal(formatPrice(12), "$12.00");
      }),
      test('formatPrice(1099.99) ترجع "$1099.99"', ({ formatPrice }) => {
        equal(formatPrice(1099.99), "$1099.99");
      }),
    ],
  },

  {
    step: 1,
    title: "api.js — getProducts (تحتاج إنترنت)",
    load: () => import("../js/api.js"),
    tests: [
      test("getProducts ترجع كل المنتجات (194)", async ({ getProducts }) => {
        const products = await getProducts();
        isArray(products);
        equal(products.length, 194);
      }),
      test("كل منتج فيه id و title و price و thumbnail و category و rating", async ({ getProducts }) => {
        const [first] = await getProducts();
        for (const key of ["id", "title", "price", "thumbnail", "category", "rating"]) {
          check(first?.[key] !== undefined, `المنتج لا يحتوي ${key}`);
        }
      }),
    ],
  },

  {
    step: 2,
    title: "api.js — getCategories (تحتاج إنترنت)",
    load: () => import("../js/api.js"),
    tests: [
      test("getCategories ترجع مصفوفة فيها slug و name", async ({ getCategories }) => {
        const categories = await getCategories();
        isArray(categories);
        check(categories.length > 10, "عدد التصنيفات قليل جداً");
        equal(typeof categories[0].slug, "string");
        equal(typeof categories[0].name, "string");
      }),
    ],
  },

  {
    step: 2,
    title: "products.js — filterProducts",
    load: () => import("../js/products.js"),
    tests: [
      test("بدون فلاتر ترجع كل المنتجات بنفس الترتيب", ({ filterProducts }) => {
        equal(ids(filterProducts(PRODUCTS, {}) ?? []), "1,2,3,4");
      }),
      test('category: "smartphones" ترجع الهواتف فقط', ({ filterProducts }) => {
        equal(ids(filterProducts(PRODUCTS, { category: "smartphones" }) ?? []), "1,2");
      }),
      test("البحث لا يهتم بالحروف الكبيرة والمسافات", ({ filterProducts }) => {
        equal(ids(filterProducts(PRODUCTS, { search: "  PHONE " }) ?? []), "1,2");
      }),
      test("البحث + التصنيف معاً", ({ filterProducts }) => {
        equal(ids(filterProducts(PRODUCTS, { category: "laptops", search: "phone" }) ?? []), "");
        equal(ids(filterProducts(PRODUCTS, { category: "laptops", search: "mac" }) ?? []), "3");
      }),
      test('sort: "price-asc" من الأرخص للأغلى', ({ filterProducts }) => {
        equal(ids(filterProducts(PRODUCTS, { sort: "price-asc" }) ?? []), "4,1,2,3");
      }),
      test('sort: "price-desc" من الأغلى للأرخص', ({ filterProducts }) => {
        equal(ids(filterProducts(PRODUCTS, { sort: "price-desc" }) ?? []), "3,2,1,4");
      }),
      test('sort: "rating" الأعلى تقييماً أولاً', ({ filterProducts }) => {
        equal(ids(filterProducts(PRODUCTS, { sort: "rating" }) ?? []), "4,1,3,2");
      }),
      test("لا تغيّر المصفوفة الأصلية", ({ filterProducts }) => {
        const copy = [...PRODUCTS];
        const result = filterProducts(copy, { sort: "price-desc" });
        isArray(result);
        equal(ids(copy), "1,2,3,4");
      }),
    ],
  },

  {
    step: 3,
    title: "api.js — getProduct (تحتاج إنترنت)",
    load: () => import("../js/api.js"),
    tests: [
      test("getProduct(1) ترجع المنتج رقم 1 بكل تفاصيله", async ({ getProduct }) => {
        const product = await getProduct(1);
        equal(product?.id, 1);
        equal(typeof product.description, "string");
        isArray(product.reviews);
      }),
      test("getProduct لمنتج غير موجود ترمي خطأ", async ({ getProduct }) => {
        try {
          await getProduct(999999);
        } catch {
          return;
        }
        throw new Error("كان يجب أن ترمي خطأ (هل تتحقق من response.ok؟)");
      }),
    ],
  },

  {
    step: 4,
    title: "storage.js — الحفظ",
    load: () => import("../js/storage.js"),
    tests: [
      test("loadData ترجع fallback إذا لا يوجد شيء", ({ loadData }) => {
        localStorage.removeItem("minishop-test");
        equal(loadData("minishop-test", "nothing"), "nothing");
      }),
      test("saveData ثم loadData ترجع نفس البيانات", ({ loadData, saveData }) => {
        saveData("minishop-test", [{ id: 7 }]);
        equal(loadData("minishop-test", [])?.[0]?.id, 7);
        localStorage.removeItem("minishop-test");
      }),
      test("بيانات تالفة ترجع fallback ولا توقف التطبيق", ({ loadData }) => {
        localStorage.setItem("minishop-test", "{broken");
        equal(loadData("minishop-test", "safe"), "safe");
        localStorage.removeItem("minishop-test");
      }),
    ],
  },

  {
    step: 4,
    title: "Cart.js — السلة",
    load: () => import("../js/Cart.js"),
    tests: [
      test("السلة الجديدة فارغة: items = [] و count = 0 و total = 0", async () => {
        const cart = await newCart();
        isArray(cart.items);
        equal(cart.items.length, 0);
        equal(cart.count, 0);
        equal(cart.total, 0);
      }),
      test("add() تضيف منتجاً بكمية 1 وبالحقول المطلوبة فقط", async () => {
        const cart = await newCart();
        cart.add(PRODUCTS[0]);
        const item = cart.items[0];
        equal(item?.quantity, 1);
        equal(
          Object.keys(item).sort().join(","),
          "id,price,quantity,thumbnail,title",
        );
      }),
      test("add() لنفس المنتج تزيد الكمية ولا تكرره", async () => {
        const cart = await newCart();
        cart.add(PRODUCTS[0]);
        cart.add(PRODUCTS[0]);
        equal(cart.items.length, 1);
        equal(cart.items[0].quantity, 2);
      }),
      test("count و total صحيحان", async () => {
        const cart = await newCart();
        cart.add(PRODUCTS[0]); // 549
        cart.add(PRODUCTS[0]); // 549
        cart.add(PRODUCTS[3]); // 12.99
        equal(cart.count, 3);
        equal(cart.total, 1110.99);
      }),
      test("total برقمين بعد الفاصلة فقط (مشكلة 0.1 + 0.2)", async () => {
        const cart = await newCart();
        cart.add({ id: 50, title: "A", price: 0.1, thumbnail: "" });
        cart.add({ id: 51, title: "B", price: 0.2, thumbnail: "" });
        equal(cart.total, 0.3);
      }),
      test("increase() و decrease() تغيّران الكمية", async () => {
        const cart = await newCart();
        cart.add(PRODUCTS[1]);
        cart.increase(2);
        cart.increase(2);
        cart.decrease(2);
        equal(cart.items[0]?.quantity, 2);
      }),
      test("decrease() عندما الكمية 1 تحذف المنتج", async () => {
        const cart = await newCart();
        cart.add(PRODUCTS[1]);
        cart.decrease(2);
        equal(cart.items.length, 0);
      }),
      test("remove() و clear()", async () => {
        const cart = await newCart();
        cart.add(PRODUCTS[0]);
        cart.add(PRODUCTS[1]);
        cart.add(PRODUCTS[2]);
        cart.remove(2);
        equal(ids(cart.items), "1,3");
        cart.clear();
        equal(cart.items.length, 0);
      }),
      test("items نسخة: تغييرها من الخارج لا يغيّر السلة", async () => {
        const cart = await newCart();
        cart.add(PRODUCTS[0]);
        cart.items.push({ id: 99 });
        equal(cart.items.length, 1);
      }),
      test("السلة تبقى بعد تحديث الصفحة (localStorage)", async () => {
        const { Cart } = await import("../js/Cart.js");
        const cart = await newCart();
        cart.add(PRODUCTS[0]);
        cart.add(PRODUCTS[2]);
        const afterRefresh = new Cart(); // كأننا فتحنا الصفحة من جديد
        equal(afterRefresh.items?.length, 2);
        equal(afterRefresh.total, 2298);
      }),
    ],
  },
];

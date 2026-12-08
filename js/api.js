// ========================================
// api.js — الكلام مع السيرفر (DummyJSON)
// ========================================
// كل الروابط وشكل البيانات التي ترجع موجودة في guide.html (قسم الـ API).
//
// كل دالة يجب أن:
//   - تستخدم async / await
//   - ترمي خطأ إذا رد السيرفر بخطأ (response.ok)
//
// 💡 فكرة: الدوال الثلاث تكرر نفس الخطوات، فيمكنك كتابة دالة مساعدة واحدة لها.

const BASE_URL = "https://dummyjson.com/products";

// TODO 1.2: ترجع مصفوفة كل المنتجات (194 منتجاً)
export async function getProducts() {}

// TODO 2.1: ترجع مصفوفة التصنيفات: [{ slug, name, url }, ...]
export async function getCategories() {}

// TODO 3.1: ترجع منتجاً واحداً بكل تفاصيله (الوصف، الصور، التقييمات...)
export async function getProduct(id) {}

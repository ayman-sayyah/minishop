// ========================================
// storage.js — الحفظ في المتصفح
// ========================================
// نفس فكرة TaskFlow، لكن هذه المرة الدوال "عامة":
// تعمل مع أي مفتاح (key) وأي بيانات.

// TODO 4.1: ترجع البيانات المحفوظة تحت key.
//   إذا لا يوجد شيء، أو البيانات تالفة -> ترجع fallback
//   مثال: loadData("minishop-cart", [])
export function loadData(key, fallback) {}

// TODO 4.2: تحفظ value تحت key.
export function saveData(key, value) {}

// ========================================
// utils.js — دوال مساعدة
// ========================================

// TODO 1.1: حوّل السعر لنص بعلامة الدولار ورقمين بعد الفاصلة.
//   9.5  -> "$9.50"
//   12   -> "$12.00"
export function formatPrice(price) {}

// ✅ جاهزة — اختصار لـ createElement + className + textContent
//   el("h3", "product-title", "Phone")  ->  <h3 class="product-title">Phone</h3>
//   el("div", "product-info")           ->  <div class="product-info"></div>
export function el(tag, className = "", text = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== "") element.textContent = text;
  return element;
}

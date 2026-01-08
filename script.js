let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({name, price});
  total += price;
  alert("✔️ المنتج اتضاف للسلة");
}

function placeOrder() {
  if (cart.length === 0) {
    alert("❌ السلة فاضية");
  } else {
    alert("✅ تم إرسال الطلب بنجاح");
    cart = [];
    total = 0;
  }
}

const products = [
  {id:1, name:"iPhone 14", price:999, category:"mobile", img:"https://picsum.photos/id/1015/600/400"},
  {id:2, name:"Samsung Smart TV", price:499, category:"electronics", img:"https://picsum.photos/id/1025/600/400"},
  {id:3, name:"Men's T-Shirt", price:20, category:"fashion", img:"https://picsum.photos/id/1005/600/400"},
  {id:4, name:"Macbook Pro", price:1299, category:"electronics", img:"https://picsum.photos/id/180/600/400"},
  {id:5, name:"Nike Shoes", price:70, category:"fashion", img:"https://picsum.photos/id/21/600/400"},
  {id:6, name:"Sony Headphones", price:120, category:"electronics", img:"https://picsum.photos/id/1080/600/400"},
  {id:7, name:"Refrigerator", price:899, category:"home", img:"https://picsum.photos/id/1062/600/400"},
  {id:8, name:"Wrist Watch", price:150, category:"fashion", img:"https://picsum.photos/id/103/600/400"},
  {id:9, name:"Gaming Console", price:450, category:"electronics", img:"https://picsum.photos/id/39/600/400"},
  {id:10, name:"Office Chair", price:220, category:"home", img:"https://picsum.photos/id/433/600/400"}
];



let cart = JSON.parse(localStorage.getItem("cart")) || [];
let discount = 0;

// Display products
function displayProducts(list=products){
  const container = document.getElementById("products");
  container.innerHTML = "";
  list.forEach(p=>{
    container.innerHTML += `
      <div class="product">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>`;
  });
}

// Add to cart
function addToCart(id){
  const item = products.find(p=>p.id===id);
  cart.push(item);
  localStorage.setItem("cart",JSON.stringify(cart));
  updateCartCount();
}

// Update cart count
function updateCartCount(){
  document.getElementById("cartCount").textContent = cart.length;
}
updateCartCount();

// Filter
function filterCategory(cat){
  if(cat==="all"){ displayProducts(); return; }
  displayProducts(products.filter(p=>p.category===cat));
}

// Search
document.getElementById("searchBox").addEventListener("input", e=>{
  const val = e.target.value.toLowerCase();
  displayProducts(products.filter(p=>p.name.toLowerCase().includes(val)));
});

// Cart Modal
function toggleCart(show=true){
  document.getElementById("cartModal").style.display = show?"block":"none";
  renderCart();
}
document.getElementById("cartBtn").onclick=()=>toggleCart(true);

// Render cart
function renderCart(){
  const list = document.getElementById("cartItems");
  list.innerHTML="";
  let total=0;
  cart.forEach((item,i)=>{
    total+=item.price;
    list.innerHTML += `<li>${item.name} - $${item.price} 
      <button onclick="removeItem(${i})">x</button></li>`;
  });
  total = total - (total*discount);
  document.getElementById("cartTotal").textContent=total.toFixed(2);
}

// Remove item
function removeItem(i){
  cart.splice(i,1);
  localStorage.setItem("cart",JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

// Coupon
function applyCoupon(){
  const code=document.getElementById("coupon").value;
  if(code==="SAVE10"){ discount=0.1; alert("10% discount applied!"); }
  else{ discount=0; alert("Invalid coupon"); }
  renderCart();
}

// Checkout
function checkout(){
  alert("Checkout complete! Thank you for shopping.");
  cart=[];
  localStorage.setItem("cart",JSON.stringify(cart));
  updateCartCount();
  toggleCart(false);
}

displayProducts();

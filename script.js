const products = [
  { title: "Smartphone", owner: "Hamza", price: "$500", category: "electronics" },
  { title: "Laptop", owner: "Ameer", price: "$900", category: "electronics" },
  { title: "Jacket", owner: "Ali", price: "$120", category: "fashion" },
  { title: "Shoes", owner: "Sara", price: "$80", category: "fashion" },

   { title: "Televison", owner: "Hamza", price: "$600", category: "electronics" },
  { title: "LCD'S", owner: "Ameer", price: "$800", category: "electronics" },
  { title: "Shirts", owner: "Ali", price: "$120", category: "fashion" },
  { title: "Sketers", owner: "Sara", price: "$200", category: "fashion" }
];

let filteredProducts = [...products];
let index = 0;

function showProduct() {
  const card = document.getElementById("card");
  card.style.animation = "none";
  card.offsetHeight; // reset animation
  card.style.animation = "fade 0.5s ease";

  document.getElementById("title").textContent =
    filteredProducts[index].title;
  document.getElementById("owner").textContent =
    "Owner: " + filteredProducts[index].owner;
  document.getElementById("price").textContent =
    filteredProducts[index].price;
}

function nextProduct() {
  index = (index + 1) % filteredProducts.length;
  showProduct();
}

function prevProduct() {
  index = (index - 1 + filteredProducts.length) % filteredProducts.length;
  showProduct();
}

function filterProducts() {
  const value = document.getElementById("filter").value;
  filteredProducts =
    value === "all"
      ? products
      : products.filter(p => p.category === value);

  index = 0;
  showProduct();
}

showProduct();

const products = [
  {
    id: 1,
    name: "Beetroot Powder",
    price: "৳ 575.00",
    image:
      "/images/beetroot-3440339_1280.jpg",
  },
  {
    id: 2,
    name: "Chickpeas ",
    price: "৳ 140.00",
    image:
      "/images/chickpea-390706_1280.jpg",
  },
  {
    id: 3,
    name: "Bay Leaf",
    price: "৳ 40.00",
    image:
      "/images/bay-leaf-2942399_1280.jpg",
  },
  {
    id: 4,
    name: "Wheat Flour",
    price: "৳ 120.00",
    image:
      "/images/flour-49689_1280.jpg",
  },
  {
    id: 5,
    name: "Mustard Oil",
    price: "৳ 2000.00",
    image:
      "/images/bath-oil-2510783_1280.jpg",
  },
  {
    id: 6,
    name: "Soybean ",
    price: "৳ 360.00",
    image:
      "/images/soy-1831703_1280.jpg",
  },
  {
    id: 7,
    name: "Cumin Powder",
    price: "৳ 240.00",
    image:
      "/images/cumin-5377177_1280.jpg",
  },
  {
    id: 8,
    name: "Spices",
    price: "৳ 140.00",
    image:
      "./images/spices-450770_1280.jpg",
  },
];

const productGrid = document.querySelector(".product-grid");

products.forEach((item) => {
  const div = document.createElement("div");
  div.classList.add("products-grid-item");

  div.innerHTML = `    <div class="products-grid-item">
        <img src="${item.image}" alt="">
        <p>${item.name}</p>
        <span><i class="ri-star-s-line"></i><i class="ri-star-s-line"></i><i class="ri-star-s-line"></i><i class="ri-star-s-line"></i><i class="ri-star-s-line"></i></span>
        <p>${item.price}</p>
        <button class="add-cart">Add to Cart</button>
    </div>

`;
  productGrid.appendChild(div);
});


const logIn=document.getElementById('login');
logIn.addEventListener('click', (event)=>{
    event.preventDefault();
    window.location.href='./index.html'
})
const offerContainer = document.getElementById("offer-container");
const close = document.getElementById("close");
close.addEventListener("click", function () {
  offerContainer.style.display = "none";
});

const sliderImages = document.querySelectorAll(".slider-images img");

let count1 = 0;

sliderImages.forEach((img, index) => {
  img.addEventListener("click", () => {
    img.style.left = `${index * 100}%`;
  });
});

const slides = () => {
  sliderImages.forEach((img) => {
    img.style.transform = `transLateX(-${count1 * 100}%)`;
  });
};

const goLeft = () => {
  count1--;
  if (count1 < 0) {
    count1 = sliderImages.length - 1;
  }

  slides();
};

const goRight = () => {
  count1++;
  if (count1 > sliderImages.length - 1) {
    count1 = 0;
  }
  slides();
};
setInterval(goRight, 5000);

const categorySlider = document.getElementById("categorySlider");
const leftBtn = document.querySelector(".cat-leftBtn");
const rightBtn = document.querySelector(".cat-rightBtn");

let count = 0;

const updateSlider = () => {
  const itemWidth =
    categorySlider.querySelector(".category-slider-img").offsetWidth + 20;
  const maxCount =
    categorySlider.children.length -
    Math.floor(categorySlider.parentElement.offsetWidth / itemWidth);

  if (count < 0) count = 0;
  if (count > maxCount) count = maxCount;

  categorySlider.style.transform = `translateX(${-count * itemWidth}px)`;
};

rightBtn.addEventListener("click", () => {
  count++;
  updateSlider();
});

leftBtn.addEventListener("click", () => {
  count--;
  updateSlider();
});


const cartModel = document.getElementById('cart-model');
const cartClose = document.getElementById('cart-close');
const cart = document.getElementById('cart');


cart.addEventListener('click', () => {
    cartModel.classList.add('active');

});


cartClose.addEventListener('click', () => {
    cartModel.classList.remove('active');

});
const mainImage = document.querySelector('.main-image');
const thumbnails = document.querySelectorAll('.thumbnail');

thumbnails.forEach(thumb => {
  thumb.addEventListener('click', () => {
    // Change main image source
    mainImage.src = thumb.src.replace('-thumbnail', '');

    // Remove active class from all thumbnails
    thumbnails.forEach(t => t.classList.remove('active'));

    // Add active class to the clicked thumbnail
    thumb.classList.add('active');
  });
});

const addToCartBtn = document.getElementById('addToCartBtn');
const cartPreview = document.querySelector('.cart-preview');
const cartItemsContainer = document.querySelector('.cart-items');
const emptyCartMsg = document.querySelector('.empty-cart');
const cartIcon = document.querySelector('.cart-icon'); // you may need to give this an id or class
const cartCount = document.querySelector('.cart-count'); // optional counter


let cartQuantity = 0;

const increaseBtn = document.getElementById('increaseBtn');
const decreaseBtn = document.getElementById('decreaseBtn');
const quantityValue = document.querySelector('.quantity-container span');

let quantity = 0;

increaseBtn.addEventListener('click', () => {
  quantity++;
  quantityValue.textContent = quantity;
});

decreaseBtn.addEventListener('click', () => {
  if (quantity > 0) {
    quantity--;
    quantityValue.textContent = quantity;
  }
});


addToCartBtn.addEventListener('click', () => {
    if (quantity === 0) return;
  cartQuantity = quantity;

  // Show and update cart count
  cartCount.textContent = cartQuantity;
  cartCount.style.display = 'inline-block';

  // Show cart preview
  cartPreview.classList.remove('d-none');
  emptyCartMsg.classList.add('d-none');

  // If this is the first item, build the markup
  if (!document.querySelector('.cart-item')) {
    cartItemsContainer.innerHTML = `
      <div class="cart-item d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center gap-3">
          <img src="./images/image-product-1-thumbnail.jpg" alt="Product" width="50" class="rounded">
          <div>
            <p class="m-0 text-muted">Fall Limited Edition Sneakers</p>
            <p class="m-0 cart-price-line">$125.00 × ${cartQuantity} <strong>$${(125 * cartQuantity).toFixed(2)}</strong></p>
          </div>
        </div>
        <img src="./images/icon-delete.svg" alt="Delete" class="delete-icon" style="cursor: pointer;">
      </div>
      <button class="checkout-btn w-100 mt-3">Checkout</button>
    `;

    // Add delete handler
    document.querySelector('.delete-icon').addEventListener('click', () => {
      cartQuantity = 0;
      cartItemsContainer.innerHTML = '';
      emptyCartMsg.classList.remove('d-none');
      cartCount.style.display = 'none';
    });
  } else {
    // Just update the quantity and total
    const priceLine = document.querySelector('.cart-price-line');
    priceLine.innerHTML = `$125.00 × ${cartQuantity} <strong>$${(125 * cartQuantity).toFixed(2)}</strong>`;
  }
});

cartIcon.addEventListener('click', () => {
  cartPreview.classList.toggle('d-none');
});

document.addEventListener('click', (event) => {
  const isClickInside = cartPreview.contains(event.target) || cartIcon.contains(event.target);
  if (!isClickInside) {
    cartPreview.classList.add('d-none');
  }
});

const images = [
  './images/image-product-1.jpg',
  './images/image-product-2.jpg',
  './images/image-product-3.jpg',
  './images/image-product-4.jpg'
];

let currentIndex = 0;

const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
nextBtn.addEventListener('click', () => {
currentIndex = (currentIndex + 1) % images.length;
mainImage.src = images[currentIndex];
});
prevBtn.addEventListener('click', () => {
currentIndex = (currentIndex - 1 + images.length) % images.length;
mainImage.src = images[currentIndex];
});

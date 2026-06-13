// =====================
// DEAL FILTER CHIPS
// =====================
// Clicking a chip highlights it as active
document.querySelectorAll('.deal-chip').forEach(chip => {
  chip.addEventListener('click', function () {
    document.querySelectorAll('.deal-chip').forEach(c => c.classList.remove('active'));
    this.classList.add('active');
  });
});

// =====================
// DEMO CART COUNTER
// =====================
// Clicking any product or deal card increments the cart badge
let cartCount = 0;

document.querySelectorAll('.prod-item, .deal-card').forEach(item => {
  item.addEventListener('click', function () {
    cartCount++;
    document.querySelector('.cart-count').textContent = cartCount;
  });
});

// =====================
// BACK TO TOP (FOOTER)
// =====================
const backToTop = document.querySelector('.footer-back-top');
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

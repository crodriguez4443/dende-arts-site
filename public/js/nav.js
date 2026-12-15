// Header del rediseño: menú móvil + carrito lateral + botón de checkout.
// El carrito usa los mismos IDs/clases de siempre (cart-toggle, cart-sidebar,
// cart-overlay, close-cart, checkout-button) que leen cart-display.js,
// cart-toast.js y cart-utils.js.

document.addEventListener('DOMContentLoaded', () => {
  // ── Menú móvil ──
  const header = document.querySelector('.hm-header');
  const burger = document.querySelector('.hm-burger');
  if (header && burger) {
    const setOpen = (open) => {
      header.setAttribute('data-open', open ? 'true' : 'false');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    burger.addEventListener('click', () => {
      setOpen(header.getAttribute('data-open') !== 'true');
    });
    header.querySelectorAll('.hm-nav a').forEach((a) => {
      a.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && header.getAttribute('data-open') === 'true') {
        setOpen(false);
        burger.focus();
      }
    });
  }

  // ── Carrito lateral ──
  const cartToggle = document.querySelector('.cart-toggle');
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartOverlay = document.getElementById('cart-overlay');
  const closeCartButton = document.getElementById('close-cart');

  function toggleCart(e) {
    if (e) e.preventDefault();
    if (!cartSidebar || !cartOverlay) return;
    const open = !cartSidebar.classList.contains('active');
    cartSidebar.classList.toggle('active', open);
    cartOverlay.classList.toggle('active', open);
    if (cartToggle) cartToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && closeCartButton) closeCartButton.focus();
  }

  if (cartToggle && cartSidebar && cartOverlay) {
    cartToggle.addEventListener('click', toggleCart);
    if (closeCartButton) closeCartButton.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && cartSidebar.classList.contains('active')) toggleCart();
    });
  }

  // ── Checkout desde el carrito lateral ──
  const checkoutButton = document.getElementById('checkout-button');
  if (checkoutButton) {
    checkoutButton.addEventListener('click', async (e) => {
      e.preventDefault();
      try {
        await window.goToSwellCheckout();
      } catch (error) {
        console.error('Error getting cart or redirecting to checkout:', error);
      }
    });
  }
});

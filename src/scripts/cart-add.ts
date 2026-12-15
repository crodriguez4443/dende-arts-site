// Agrega un producto al carrito de Swell usando la instancia compartida de
// Layout.astro (window.initializeSwell / swell.cachedCart), para que el contador
// y el carrito lateral queden sincronizados. Dispara add_to_cart (GA4) y
// AddToCart (Meta) igual que la página de producto original.

type AddArgs = {
  productId: string;
  quantity: number;
  options: Record<string, string>;
  itemName?: string;
};

export async function addProductToCart({ productId, quantity, options, itemName }: AddArgs) {
  const w = window as any;
  let swell = w.swell;
  if (typeof w.initializeSwell === 'function') {
    swell = (await w.initializeSwell()) || w.swell;
  }
  const payload = { product_id: productId, quantity, options };
  const cart = swell?.cachedCart
    ? await swell.cachedCart.addItem(payload)
    : await swell.cart.addItem(payload);

  w.swellCartCount = cart?.itemQuantity ?? w.swellCartCount ?? 0;
  if (typeof w.updateCartCount === 'function') w.updateCartCount();
  if (typeof w.updateCartDisplay === 'function') w.updateCartDisplay();

  // Never let analytics break the actual add-to-cart.
  try {
    const added = cart?.items?.[cart.items.length - 1];
    const price = typeof added?.price === 'number' ? added.price : undefined;
    w.gtag?.('event', 'add_to_cart', {
      currency: 'USD',
      value: price != null ? price * quantity : undefined,
      items: [{ item_id: productId, item_name: itemName, price, quantity }],
    });
    w.fbq?.('track', 'AddToCart', {
      content_type: 'product',
      content_ids: [productId],
      value: price != null ? price * quantity : undefined,
      currency: 'USD',
    });
  } catch (err) {
    console.error('GA4 add_to_cart failed:', err);
  }

  if (typeof w.showCartToast === 'function') w.showCartToast();
  return cart;
}

// Estado visual del botón: "Adding…" → "Added to cart" (pop) → vuelve.
export async function runAddButton(btn: HTMLButtonElement, doAdd: () => Promise<unknown>, after?: () => void) {
  const label = btn.querySelector('.dd-btn__label');
  const orig = label?.textContent || '';
  if (label) label.textContent = 'Adding…';
  btn.disabled = true;
  try {
    await doAdd();
    btn.dataset.state = 'done';
    if (label) label.textContent = 'Added to cart';
    setTimeout(() => {
      btn.dataset.state = 'idle';
      btn.disabled = false;
      if (label) label.textContent = orig;
      after?.();
    }, 1800);
  } catch (err) {
    console.error('Could not add to cart:', err);
    if (label) label.textContent = 'Something went wrong. Try again';
    btn.disabled = false;
    setTimeout(() => { if (label) label.textContent = orig; after?.(); }, 2500);
  }
}

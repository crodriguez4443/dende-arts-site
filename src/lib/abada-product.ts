// Lee el Abadá Jogger desde Swell en el build (misma clave pública que
// [product].astro), para que la home pueda agregar al carrito directamente.
// Si Swell no responde, devuelve null y la home muestra un link al producto.
let cached: Promise<any> | null = null;

export function getAbadaProduct(): Promise<any> {
  if (!cached) {
    cached = (async () => {
      try {
        const swellModule = await import('swell-js');
        const swell: any = (swellModule as any).default || swellModule;
        await swell.init('dendearts', 'pk_kWLyA4guBdwbH1pwBV32Dp7smCsqlIgK', { useCamelCase: true });
        const product = await swell.products.get('abada-joggers');
        return product || null;
      } catch (err) {
        console.error('Could not fetch the Abada Joggers from Swell at build time:', err);
        return null;
      }
    })();
  }
  return cached;
}

// Opción de talla del producto: [{ name: 'XS', id: '…' }, …]
export function sizeOptions(product: any): { optionName: string; values: { name: string; id: string }[] } | null {
  const opt = product?.options?.find((o: any) => /size/i.test(o.name)) || product?.options?.[0];
  if (!opt?.values?.length) return null;
  return { optionName: opt.name, values: opt.values.map((v: any) => ({ name: v.name, id: v.id })) };
}

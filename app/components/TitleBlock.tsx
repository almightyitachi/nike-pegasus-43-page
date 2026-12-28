import type { SizeRecord } from "@/lib/types";

// The data has no currency field; USD is assumed.
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function TitleBlock({ product, isNew }: { product: SizeRecord; isNew: boolean }) {
  return (
    <section className="title">
      {isNew && <span className="badge">New</span>}
      <h1>{product.product_name}</h1>
      <p className="colorway">{product.colorway}</p>
      <p className="price" data-testid="price">{money.format(product.price)}</p>
    </section>
  );
}

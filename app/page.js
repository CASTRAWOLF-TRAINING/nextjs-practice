import Link from "next/link";
import { getProducts } from "@/lib/api";

export default async function HomePage() {
  const products = await getProducts();
  return (
    <section>
      <h1>Products</h1>
      <div className="grid">
        {products.map((p) => (
          <article key={p.id} className="card">
            {/* Starter uses a plain <img>. Your task may change this. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={p.name} width="100%" />
            <h3>{p.name}</h3>
            <p className="price">${p.price}</p>
            <Link href={`/products/${p.id}`}>Details</Link>
          </article>
        ))}
      </div>
    </section>
  );
}

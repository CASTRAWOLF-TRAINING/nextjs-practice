import { getProducts } from "@/lib/api";
import PriceForm from "./PriceForm";

export default async function AdminPage() {
  const products = await getProducts();
  return (
    <section>
      <h1>Admin: change prices</h1>
      {products.map((p) => (
        <PriceForm key={p.id} product={p} />
      ))}
    </section>
  );
}

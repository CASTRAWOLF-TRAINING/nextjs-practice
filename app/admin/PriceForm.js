"use client";

import { useState, useTransition } from "react";
import { updatePrice } from "./actions";

export default function PriceForm({ product }) {
  const [price, setPrice] = useState(product.price);
  const [saved, setSaved] = useState(false);
  const [pending, startTransition] = useTransition();

  function save(e) {
    e.preventDefault();
    setSaved(false);
    startTransition(async () => {
      await updatePrice(product.id, Number(price));
      setSaved(true);
    });
  }

  return (
    <form onSubmit={save} className="row">
      <span>{product.name}</span>
      <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
      <button disabled={pending}>{pending ? "Saving..." : "Save"}</button>
      {saved && <span className="muted">Saved</span>}
    </form>
  );
}

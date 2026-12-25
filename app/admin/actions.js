"use server";

import { API_URL } from "@/lib/api";

export async function updatePrice(id, price) {
  const res = await fetch(`${API_URL}/products/${id}`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ price }),
  });
  if (!res.ok) throw new Error("Failed to update price");
  // TODO (depends on your TASK.md): pages that show this price must update.
}

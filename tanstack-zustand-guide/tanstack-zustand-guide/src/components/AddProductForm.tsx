import { useState } from "react";
import { useAddProductMutation } from "../queries/useProducts";

/**
 * A mutation. `mutate(title)` fires it; `isPending` is the in-flight flag.
 * On success the hook invalidates the products query, which refetches the list.
 */
export default function AddProductForm() {
  const [title, setTitle] = useState("");
  const { mutate, isPending } = useAddProductMutation();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    mutate(title.trim(), {
      onSuccess: () => setTitle(""), // per-call callback (in addition to the hook's)
    });
  };

  return (
    <form className="add-form" onSubmit={onSubmit}>
      <input
        className="input"
        placeholder="New product title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="btn" disabled={isPending}>
        {isPending ? "Adding…" : "Add product"}
      </button>
    </form>
  );
}

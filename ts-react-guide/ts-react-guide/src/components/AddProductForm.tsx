import { useState } from "react";
import { useAddProductMutation } from "../features/api/apiSlice";

export default function AddProductForm() {
  const [title, setTitle] = useState("");
  // mutation hook: trigger fn + typed status object
  const [addProduct, { isLoading }] = useAddProductMutation();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      // addProduct expects Pick<Product,"title"> — TS enforces the arg shape
      await addProduct({ title: title.trim() }).unwrap();
      setTitle("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form className="add-form" onSubmit={onSubmit}>
      <input
        className="input"
        placeholder="New product title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="btn" disabled={isLoading}>
        {isLoading ? "Adding…" : "Add product"}
      </button>
    </form>
  );
}

import { useState } from "react";
import { useAddProductMutation } from "../features/api/apiSlice";

/**
 * A MUTATION in action. useAddProductMutation() returns a trigger function
 * plus status. Because addProduct invalidates the "Products" tag, the list
 * above re-fetches automatically after a successful add.
 *
 * (dummyjson fakes the write — it won't truly persist — but the request,
 * the response, and the invalidation all really happen.)
 */
export default function AddProductForm() {
  const [title, setTitle] = useState("");
  const [addProduct, { isLoading, isSuccess }] = useAddProductMutation();

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    // .unwrap() lets us await the result and catch errors with try/catch
    try {
      await addProduct({ title: title.trim() }).unwrap();
      setTitle("");
    } catch (err) {
      console.error("Add failed", err);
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
      {isSuccess && <span className="ok">Added ✓</span>}
    </form>
  );
}

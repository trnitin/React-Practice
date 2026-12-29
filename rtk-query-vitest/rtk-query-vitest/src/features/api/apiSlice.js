import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

/**
 * RTK QUERY — this one file replaces: fetch calls, loading/error state,
 * caching, and re-fetching. You describe your endpoints; RTK Query generates
 * React hooks for them automatically.
 *
 * Demo API: dummyjson.com (same one your cart practice used).
 */
export const apiSlice = createApi({
  reducerPath: "api", // where this slice lives in the store
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),

  // "Tags" are labels on cached data. A mutation can invalidate a tag, which
  // tells any query holding that tag to re-fetch. That's how a POST keeps the
  // list fresh without you manually re-calling it.
  tagTypes: ["Products"],

  endpoints: (builder) => ({
    // QUERY: read data. Generates useGetProductsQuery()
    getProducts: builder.query({
      query: (limit = 12) => `/products?limit=${limit}`,
      // unwrap the API's envelope so components get a clean array
      transformResponse: (response) => response.products,
      providesTags: ["Products"], // this cache is tagged "Products"
    }),

    // QUERY with an argument: useGetProductByIdQuery(id)
    getProductById: builder.query({
      query: (id) => `/products/${id}`,
    }),

    // MUTATION: write data. Generates useAddProductMutation()
    addProduct: builder.mutation({
      query: (newProduct) => ({
        url: "/products/add",
        method: "POST",
        body: newProduct,
      }),
      // after a successful add, invalidate "Products" -> getProducts re-fetches
      invalidatesTags: ["Products"],
    }),

    // another MUTATION: useDeleteProductMutation()
    deleteProduct: builder.mutation({
      query: (id) => ({ url: `/products/${id}`, method: "DELETE" }),
      invalidatesTags: ["Products"],
    }),
  }),
});

// RTK Query auto-creates a hook per endpoint. Import these in components.
export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useAddProductMutation,
  useDeleteProductMutation,
} = apiSlice;

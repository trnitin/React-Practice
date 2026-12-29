import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product } from "../../types";

/**
 * RTK Query in TypeScript. The key idea: you annotate each endpoint with
 *   builder.query<ResultType, ArgType>(...)
 * and everything downstream — the generated hook's `data`, the mutation's
 * argument — is typed automatically. No manual typing in components.
 */

// The raw API envelope shape (what dummyjson returns for a list).
interface ProductsResponse {
  products: Product[];
  total: number;
}

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
  tagTypes: ["Products"],
  endpoints: (builder) => ({
    //        <returns, arg>
    getProducts: builder.query<Product[], number | void>({
      query: (limit = 8) => `/products?limit=${limit}`,
      // transformResponse is typed: (res: ProductsResponse) => Product[]
      transformResponse: (res: ProductsResponse) => res.products,
      providesTags: ["Products"],
    }),
    addProduct: builder.mutation<Product, Pick<Product, "title">>({
      query: (body) => ({ url: "/products/add", method: "POST", body }),
      invalidatesTags: ["Products"],
    }),
  }),
});

// Hooks are generated AND fully typed from the annotations above.
export const { useGetProductsQuery, useAddProductMutation } = apiSlice;

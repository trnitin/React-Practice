import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchProducts, addProduct } from "../api/products";

/**
 * TanStack Query hooks. The mental model, mapped from RTK Query:
 *   RTK Query endpoint  ->  a useQuery/useMutation here
 *   providesTags/invalidatesTags  ->  queryKey + queryClient.invalidateQueries
 *
 * QUERY KEYS are the cache identity. Anything using the same key shares one
 * cached result; invalidating a key refetches everyone using it. Keeping keys
 * in one place (a "key factory") avoids typos.
 */
export const productKeys = {
  all: ["products"] as const,
  list: (limit: number) => [...productKeys.all, limit] as const,
};

export function useProductsQuery(limit = 6) {
  return useQuery({
    queryKey: productKeys.list(limit),
    queryFn: () => fetchProducts(limit),
    staleTime: 30_000, // treat data as fresh for 30s before refetching
  });
}

export function useAddProductMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (title: string) => addProduct(title),
    // after a successful add, invalidate the products cache -> it refetches
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
  });
}

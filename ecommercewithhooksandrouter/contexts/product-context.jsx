import React, { createContext, useContext } from "react";
import { useApi } from "../hooks/useApi";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  // Call the custom hook here
  const { data, error, loading } = useApi(
    "https://dummyjson.com/products?limit=200"
  );
  const contextValue = {
    products: data?.products, // Default to empty array if null during initial load
    error,
    loading,
  };

  return (
    <ProductContext.Provider value={contextValue}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);

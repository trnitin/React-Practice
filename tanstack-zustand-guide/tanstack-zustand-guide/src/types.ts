export interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

export interface CartItem extends Pick<Product, "id" | "title" | "price"> {
  qty: number;
}

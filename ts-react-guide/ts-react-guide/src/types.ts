// Shared domain types used across the app.
// Keeping types in one place (and importing them) is itself good TS hygiene.

export interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

// A recursive type: a Comment contains Comments. TS handles self-reference fine.
export interface CommentNode {
  id: number;
  author: string;
  text: string;
  replies: CommentNode[];
}

// A cart line item — note it reuses a slice of Product via Pick (utility type).
export interface CartItem extends Pick<Product, "id" | "title" | "price"> {
  qty: number;
}

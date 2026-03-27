// One line in the shopping cart (same book merged by bookId with a running quantity).
export interface CartItem {
  bookId: number;
  title: string;
  price: number; // Unit price
  quantity: number;
}


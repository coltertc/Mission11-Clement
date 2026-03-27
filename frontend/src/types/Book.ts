// Shape of a book row returned by the API (JSON uses camelCase from ASP.NET).
export interface Book {
  bookId: number;
  title: string;
  author: string;
  publisher: string;
  isbn: string;
  classification: string;
  category: string;
  pageCount: number;
  price: number;
}

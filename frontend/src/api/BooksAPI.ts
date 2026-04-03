// Books REST client: all fetches go to /Books/... on the API.
// Local dev: default base is https://localhost:5000 (same as before).
// Azure: set VITE_API_BASE_URL when you run `npm run build`.
import type { Book } from '../types/Book';

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ??
  'https://localhost:5000';

const BOOKS_PREFIX = `${API_BASE}/Books`;

type FetchBooksResponse = {
  books: Book[];
  totalNumBooks: number;
};

/** Paged list with optional category filters (used by storefront and admin). */
export const fetchBooks = async (
  pageSize: number,
  pageNum: number,
  sortOrder: 'asc' | 'desc',
  selectedCategories: string[],
): Promise<FetchBooksResponse> => {
  const categoryParams = selectedCategories
    .map((cat) => `categories=${encodeURIComponent(cat)}`)
    .join('&');

  const response = await fetch(
    `${BOOKS_PREFIX}/AllBooks?pageSize=${pageSize}&pageNum=${pageNum}&sortOrder=${sortOrder}${selectedCategories.length ? `&${categoryParams}` : ''}`,
  );

  if (!response.ok) {
    throw new Error('Failed to fetch books');
  }

  return response.json();
};

/** Distinct category names for the sidebar filter. */
export const fetchBookCategories = async (): Promise<string[]> => {
  const response = await fetch(`${BOOKS_PREFIX}/GetBookCategories`);
  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }
  return response.json();
};

/** POST: server assigns BookId (send bookId 0). */
export const addBook = async (newBook: Book): Promise<Book> => {
  const response = await fetch(`${BOOKS_PREFIX}/AddBook`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newBook),
  });

  if (!response.ok) {
    throw new Error('Failed to add book');
  }

  return response.json();
};

/** PUT: replace fields for an existing row. */
export const updateBook = async (
  bookId: number,
  updated: Book,
): Promise<Book> => {
  const response = await fetch(`${BOOKS_PREFIX}/UpdateBook/${bookId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updated),
  });

  if (!response.ok) {
    throw new Error('Failed to update book');
  }

  return response.json();
};

/** DELETE: remove row; API returns 204 No Content on success. */
export const deleteBook = async (bookId: number): Promise<void> => {
  const response = await fetch(`${BOOKS_PREFIX}/DeleteBook/${bookId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete book');
  }
};

// Books REST client: all fetches go to /Books/... on the API.
// Deployed backend (change to https://localhost:5000 when running the API locally).
import type { Book } from '../types/Book';

const API_BASE =
  'https://bookstore-clem-backend-hzbxexf9f9f6h0fr.francecentral-01.azurewebsites.net';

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

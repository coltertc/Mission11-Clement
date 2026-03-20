import { useEffect, useState } from 'react';
import type { Book } from './types/Book';

type ApiResponse = {
  totalNumBooks: number;
  books: Book[];
};

function BookList() {
  // Component state for data and UI controls.
  const [books, setBooks] = useState<Book[]>([]);
  const [pageSize, setPageSize] = useState<number>(5);
  const [pageNum, setPageNum] = useState<number>(1);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    const fetchBooks = async () => {
      // Query the API with current paging and sorting choices.
      const response = await fetch(
        `https://localhost:5000/Books/AllBooks?pageSize=${pageSize}&pageNum=${pageNum}&sortOrder=${sortOrder}`
      );

      const data: ApiResponse = await response.json();
      setBooks(data.books);
      setTotalItems(data.totalNumBooks);
    };

    fetchBooks();
  }, [pageSize, pageNum, sortOrder]);

  // Used to render page number buttons.
  const totalPages = Math.ceil(totalItems / pageSize);

  return (
    <div className="container py-4">
      <h1 className="mb-4">Online Bookstore</h1>

      <div className="d-flex gap-3 align-items-center mb-3">
        <label className="form-label mb-0">
          Results per page:
          <select
            className="form-select"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPageNum(1);
            }}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
        </label>

        <label className="form-label mb-0">
          Sort by title:
          <select
            className="form-select"
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value as 'asc' | 'desc');
              setPageNum(1);
            }}
          >
            <option value="asc">A to Z</option>
            <option value="desc">Z to A</option>
          </select>
        </label>
      </div>

      {books.map((b) => (
        <div className="card mb-3" key={b.bookId}>
          <div className="card-body">
            <h5 className="card-title">{b.title}</h5>
            <ul className="list-unstyled mb-0">
              <li>
                <strong>Author:</strong> {b.author}
              </li>
              <li>
                <strong>Publisher:</strong> {b.publisher}
              </li>
              <li>
                <strong>ISBN:</strong> {b.isbn}
              </li>
              <li>
                <strong>Classification:</strong> {b.classification}
              </li>
              <li>
                <strong>Category:</strong> {b.category}
              </li>
              <li>
                <strong>Pages:</strong> {b.pageCount}
              </li>
              <li>
                <strong>Price:</strong> ${b.price.toFixed(2)}
              </li>
            </ul>
          </div>
        </div>
      ))}

      <div className="d-flex align-items-center gap-2 flex-wrap">
        <button
          className="btn btn-outline-primary"
          disabled={pageNum === 1}
          onClick={() => setPageNum(pageNum - 1)}
        >
          Previous
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            className={`btn ${pageNum === i + 1 ? 'btn-primary' : 'btn-outline-primary'}`}
            key={i + 1}
            onClick={() => setPageNum(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          className="btn btn-outline-primary"
          disabled={pageNum === totalPages || totalPages === 0}
          onClick={() => setPageNum(pageNum + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default BookList;

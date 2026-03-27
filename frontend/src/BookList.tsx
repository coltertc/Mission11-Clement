// Main bookstore page: loads paged books from the API, category filter, and add-to-cart flow.
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Book } from './types/Book';
import CategoryFilter from './components/CategoryFilter';
import CartSummary from './components/CartSummary';
import { useCart } from './context/CartContext';

/**
 * Bootstrap: grid (`container`, `row`, `col-md-*`), cards, buttons, forms.
 * Two “not in videos” items (comments at top of `CartSummary.tsx` and `CartPage.tsx`):
 * badge cart count, striped bordered table on cart.
 */

type ApiResponse = {
  totalNumBooks: number;
  books: Book[];
};

// Saved when user clicks Add to Cart so Continue Shopping can restore page/filter/sort.
const CART_RETURN_STATE_KEY = 'mission11_cart_return_state_v1';

function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [pageSize, setPageSize] = useState<number>(5);
  const [pageNum, setPageNum] = useState<number>(1);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [restoreDone, setRestoreDone] = useState(false);

  const navigate = useNavigate();
  const { addToCart } = useCart();

  // One-time: after returning from /cart, reapply saved list state before fetching books.
  useEffect(() => {
    const raw = sessionStorage.getItem(CART_RETURN_STATE_KEY);
    if (!raw) {
      setRestoreDone(true);
      return;
    }

    try {
      const parsed = JSON.parse(raw) as {
        pageSize?: number;
        pageNum?: number;
        sortOrder?: 'asc' | 'desc';
        selectedCategories?: string[];
      };

      if (typeof parsed.pageSize === 'number') setPageSize(parsed.pageSize);
      if (typeof parsed.pageNum === 'number') setPageNum(parsed.pageNum);
      if (parsed.sortOrder === 'asc' || parsed.sortOrder === 'desc')
        setSortOrder(parsed.sortOrder);
      if (Array.isArray(parsed.selectedCategories))
        setSelectedCategories(parsed.selectedCategories);
    } finally {
      sessionStorage.removeItem(CART_RETURN_STATE_KEY);
    }

    setRestoreDone(true);
  }, []);

  // Load books whenever paging, sort, or categories change (waits until restore step above finishes).
  useEffect(() => {
    if (!restoreDone) return;

    const fetchBooks = async () => {
      const categoryParams = selectedCategories
        .map((cat) => `categories=${encodeURIComponent(cat)}`)
        .join('&');

      const response = await fetch(
        `https://localhost:5000/Books/AllBooks?pageSize=${pageSize}&pageNum=${pageNum}&sortOrder=${sortOrder}${selectedCategories.length ? `&${categoryParams}` : ''}`
      );

      const data: ApiResponse = await response.json();
      setBooks(data.books);
      setTotalItems(data.totalNumBooks);
    };

    fetchBooks();
  }, [restoreDone, pageSize, pageNum, sortOrder, selectedCategories]);

  const totalPages = Math.ceil(totalItems / pageSize);

  return (
    <div className="container py-4">
      {/* Header: title + cart summary (item count and dollar total) */}
      <div className="d-flex justify-content-between align-items-center mb-4 gap-3">
        <h1 className="mb-0">Online Bookstore</h1>
        <CartSummary />
      </div>

      {/* Sidebar: category checkboxes; main column: controls, book cards, pagination */}
      <div className="row">
        <div className="col-md-3 mb-4">
          <CategoryFilter
            selectedCategories={selectedCategories}
            setSelectedCategories={(cats) => {
              setSelectedCategories(cats);
              setPageNum(1);
            }}
          />
        </div>

        <div className="col-md-9">
          <div className="d-flex gap-3 align-items-center mb-3 flex-wrap">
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
                <div className="d-flex justify-content-between gap-3 flex-wrap">
                  <div>
                    <h5 className="card-title mb-2">{b.title}</h5>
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

                  <div className="d-flex flex-column justify-content-between align-items-end">
                    <div className="text-end mb-2">
                      <div className="small text-muted">Add to cart</div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        // Remember this exact view so the user can return after adding.
                        sessionStorage.setItem(
                          CART_RETURN_STATE_KEY,
                          JSON.stringify({
                            pageSize,
                            pageNum,
                            sortOrder,
                            selectedCategories,
                          }),
                        );

                        addToCart({
                          bookId: b.bookId,
                          title: b.title,
                          price: b.price,
                        });
                        navigate('/cart');
                      }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Page controls: total page count comes from API (depends on category filter). */}
          <div className="d-flex align-items-center gap-2 flex-wrap mt-3">
            <button
              className="btn btn-outline-primary"
              disabled={pageNum === 1}
              onClick={() => setPageNum(pageNum - 1)}
            >
              Previous
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                className={`btn ${
                  pageNum === i + 1
                    ? 'btn-primary'
                    : 'btn-outline-primary'
                }`}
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
      </div>
    </div>
  );
}

export default BookList;

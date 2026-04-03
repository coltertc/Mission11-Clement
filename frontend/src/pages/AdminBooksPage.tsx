// Phase 6 admin UI: CRUD on books (table + add/edit forms + paging).
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Book } from '../types/Book';
import { deleteBook, fetchBooks } from '../api/BooksAPI';
import Pagination from '../components/Pagination';
import NewBookForm from '../components/NewBookForm';
import EditBookForm from '../components/EditBookForm';

const AdminBooksPage = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [pageSize, setPageSize] = useState(10);
  const [pageNum, setPageNum] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [showForm, setShowForm] = useState(false);
  // Row being edited inline (null = show table only).
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  // Load current page whenever page size or page number changes.
  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchBooks(pageSize, pageNum, 'asc', []);
        setBooks(data.books);
        setTotalPages(Math.ceil(data.totalNumBooks / pageSize));
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [pageSize, pageNum]);

  // Call after add/edit/delete so totals and rows stay in sync.
  const refresh = () =>
    fetchBooks(pageSize, pageNum, 'asc', []).then((data) => {
      setBooks(data.books);
      setTotalPages(Math.ceil(data.totalNumBooks / pageSize));
    });

  const handleDelete = async (bookId: number) => {
    const ok = window.confirm('Delete this book from the database?');
    if (!ok) return;

    try {
      await deleteBook(bookId);
      setBooks(books.filter((b) => b.bookId !== bookId));
      await refresh();
    } catch {
      alert('Failed to delete book. Please try again.');
    }
  };

  if (loading) return <p className="p-4">Loading books...</p>;
  if (error) return <p className="p-4 text-danger">Error: {error}</p>;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h1 className="mb-0">Admin — Books</h1>
        <Link to="/" className="btn btn-outline-secondary">
          Back to bookstore
        </Link>
      </div>

      {!showForm && (
        <button
          type="button"
          className="btn btn-success mb-3"
          onClick={() => setShowForm(true)}
        >
          Add Book
        </button>
      )}

      {showForm && (
        <NewBookForm
          onSuccess={() => {
            setShowForm(false);
            void refresh();
          }}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingBook && (
        <EditBookForm
          book={editingBook}
          onSuccess={() => {
            setEditingBook(null);
            void refresh();
          }}
          onCancel={() => setEditingBook(null)}
        />
      )}

      <table className="table table-bordered table-striped table-responsive-md">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>ISBN</th>
            <th>Price</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.bookId}>
              <td>{b.bookId}</td>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.category}</td>
              <td>{b.isbn}</td>
              <td>${b.price.toFixed(2)}</td>
              <td className="text-nowrap">
                <button
                  type="button"
                  className="btn btn-primary btn-sm me-1"
                  onClick={() => setEditingBook(b)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(b.bookId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination
        currentPage={pageNum}
        totalPages={totalPages}
        pageSize={pageSize}
        onPageChange={setPageNum}
        onPageSizeChange={(newSize) => {
          setPageSize(newSize);
          setPageNum(1);
        }}
      />
    </div>
  );
};

export default AdminBooksPage;

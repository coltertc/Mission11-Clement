// Form for inserting a book; POSTs to /Books/AddBook (server generates BookId).
import { useState } from 'react';
import type { Book } from '../types/Book';
import { addBook } from '../api/BooksAPI';

interface NewBookFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

// Initial state: bookId 0 tells EF/SQLite to assign the next id.
const emptyBook = (): Book => ({
  bookId: 0,
  title: '',
  author: '',
  publisher: '',
  isbn: '',
  classification: '',
  category: '',
  pageCount: 0,
  price: 0,
});

const NewBookForm = ({ onSuccess, onCancel }: NewBookFormProps) => {
  const [formData, setFormData] = useState<Book>(emptyBook());

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    if (name === 'pageCount' || name === 'price') {
      setFormData({
        ...formData,
        [name]: name === 'pageCount' ? parseInt(value, 10) || 0 : parseFloat(value) || 0,
      });
      return;
    }
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addBook({ ...formData, bookId: 0 });
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="card card-body mb-4 border">
      <h2 className="h5 mb-3">Add New Book</h2>
      <div className="row g-2">
        <div className="col-md-6">
          <label className="form-label">
            Title
            <input
              type="text"
              name="title"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="col-md-6">
          <label className="form-label">
            Author
            <input
              type="text"
              name="author"
              className="form-control"
              value={formData.author}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="col-md-6">
          <label className="form-label">
            Publisher
            <input
              type="text"
              name="publisher"
              className="form-control"
              value={formData.publisher}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="col-md-6">
          <label className="form-label">
            ISBN
            <input
              type="text"
              name="isbn"
              className="form-control"
              value={formData.isbn}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="col-md-6">
          <label className="form-label">
            Classification
            <input
              type="text"
              name="classification"
              className="form-control"
              value={formData.classification}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="col-md-6">
          <label className="form-label">
            Category
            <input
              type="text"
              name="category"
              className="form-control"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="col-md-6">
          <label className="form-label">
            Page count
            <input
              type="number"
              name="pageCount"
              className="form-control"
              min={0}
              value={formData.pageCount}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="col-md-6">
          <label className="form-label">
            Price
            <input
              type="number"
              name="price"
              className="form-control"
              min={0}
              step="0.01"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </label>
        </div>
      </div>
      <div className="mt-3 d-flex gap-2">
        <button type="submit" className="btn btn-success">
          Add Book
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default NewBookForm;

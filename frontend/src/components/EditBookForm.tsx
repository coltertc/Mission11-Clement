// Form for updating one row; PUTs to /Books/UpdateBook/{id}.
import { useState } from 'react';
import type { Book } from '../types/Book';
import { updateBook } from '../api/BooksAPI';

interface EditBookFormProps {
  book: Book;
  onSuccess: () => void;
  onCancel: () => void;
}

const EditBookForm = ({ book, onSuccess, onCancel }: EditBookFormProps) => {
  const [formData, setFormData] = useState<Book>({ ...book });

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
    await updateBook(formData.bookId, formData);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="card card-body mb-4 border border-primary">
      <h2 className="h5 mb-3">Edit Book #{formData.bookId}</h2>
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
        <button type="submit" className="btn btn-primary">
          Update Book
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditBookForm;

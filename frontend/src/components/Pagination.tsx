// Shared paging control: prev/next, page number buttons, page size select.
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  onPageChange: (newPage: number) => void;
  onPageSizeChange: (newSize: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) => {
  return (
    <div className="d-flex align-items-center gap-2 flex-wrap mt-3">
      <button
        type="button"
        className="btn btn-outline-primary"
        disabled={currentPage === 1 || totalPages === 0}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </button>
      {[...Array(totalPages)].map((_, i) => (
        <button
          type="button"
          className={`btn ${
            currentPage === i + 1 ? 'btn-primary' : 'btn-outline-primary'
          }`}
          key={i + 1}
          onClick={() => onPageChange(i + 1)}
        >
          {i + 1}
        </button>
      ))}
      <button
        type="button"
        className="btn btn-outline-primary"
        disabled={currentPage === totalPages || totalPages === 0}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>
      <label className="form-label mb-0 ms-2">
        Results per page:
        <select
          className="form-select d-inline-block w-auto ms-1"
          value={pageSize}
          onChange={(e) => {
            onPageSizeChange(Number(e.target.value));
            onPageChange(1);
          }}
        >
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="20">20</option>
        </select>
      </label>
    </div>
  );
};

export default Pagination;

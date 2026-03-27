// Left-column filter: loads distinct categories from the API; parent handles paging reset.
import { useEffect, useState } from 'react';

function CategoryFilter({
  selectedCategories,
  setSelectedCategories,
}: {
  selectedCategories: string[];
  setSelectedCategories: (categories: string[]) => void;
}) {
  const [categories, setCategories] = useState<string[]>([]);

  // Distinct category names once on mount (sidebar list).
  useEffect(() => {
    const fetchCategories = async () => {
      const response = await fetch('https://localhost:5000/Books/GetBookCategories');
      const data = (await response.json()) as string[];
      setCategories(data);
    };

    fetchCategories();
  }, []);

  return (
    <div>
      <h5 className="mb-3">Book Categories</h5>

      <div className="d-flex flex-column gap-2">
        {categories.map((c) => (
          <div key={c} className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id={`cat_${c}`}
              value={c}
              checked={selectedCategories.includes(c)}
              onChange={({ target }) => {
                const checked = target.checked;
                const updated = checked
                  ? [...selectedCategories, c]
                  : selectedCategories.filter((x) => x !== c);
                setSelectedCategories(updated);
              }}
            />
            <label className="form-check-label" htmlFor={`cat_${c}`}>
              {c}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryFilter;


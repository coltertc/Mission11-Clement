// REST endpoints for the bookstore SPA: paged book list, optional category filter, category list.
using Microsoft.AspNetCore.Mvc;
using Mission11_Clement.API.Data;

namespace Mission11_Clement.API.Controllers;

[Route("[controller]")]
[ApiController]
public class BooksController : ControllerBase
{
    private readonly BookstoreContext _bookstoreContext;

    public BooksController(BookstoreContext bookstoreContext)
    {
        _bookstoreContext = bookstoreContext;
    }

    // GET .../Books/AllBooks?pageSize=&pageNum=&sortOrder=&categories=&categories=
    [HttpGet("AllBooks")]
    public IActionResult GetBooks(
        int pageSize = 5,
        int pageNum = 1,
        string sortOrder = "asc",
        [FromQuery] List<string>? categories = null
    )
    {
        // Build one query that can be sorted, filtered, and paged.
        var query = _bookstoreContext.Books.AsQueryable();

        if (categories is not null && categories.Any())
        {
            // Filter by selected categories (supports multiple query params like ?categories=A&categories=B).
            query = query.Where(b => categories.Contains(b.Category));
        }

        // Sort by title (default A-Z, optional Z-A).
        query = sortOrder.ToLower() == "desc"
            ? query.OrderByDescending(b => b.Title)
            : query.OrderBy(b => b.Title);

        // Keep total count for pagination controls on the frontend.
        var totalNumBooks = query.Count();

        // Return only the books for the requested page.
        var books = query
            .Skip((pageNum - 1) * pageSize)
            .Take(pageSize)
            .ToList();

        return Ok(new
        {
            TotalNumBooks = totalNumBooks,
            Books = books
        });
    }

    // Distinct categories for the sidebar checkboxes (sorted A–Z).
    [HttpGet("GetBookCategories")]
    public IActionResult GetBookCategories()
    {
        var categories = _bookstoreContext.Books
            .Select(b => b.Category)
            .Distinct()
            .OrderBy(c => c)
            .ToList();

        return Ok(categories);
    }
}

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

    [HttpGet("AllBooks")]
    public IActionResult GetBooks(int pageSize = 5, int pageNum = 1, string sortOrder = "asc")
    {
        // Build one query that can be sorted and paged.
        var query = _bookstoreContext.Books.AsQueryable();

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
}

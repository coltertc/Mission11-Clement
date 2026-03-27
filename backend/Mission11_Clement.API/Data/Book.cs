// Entity for one row in the Books table (SQLite). Scaffolded shape; used by EF Core queries and API JSON.
using System;
using System.Collections.Generic;

namespace Mission11_Clement.API.Data;

public partial class Book
{
    public int BookId { get; set; }

    public string Title { get; set; } = null!;

    public string Author { get; set; } = null!;

    public string Publisher { get; set; } = null!;

    // Mapped to column "ISBN" in OnModelCreating (see BookstoreContext).
    public string Isbn { get; set; } = null!;

    public string Classification { get; set; } = null!;

    // Used for sidebar filtering (distinct values via GetBookCategories).
    public string Category { get; set; } = null!;

    public int PageCount { get; set; }

    public double Price { get; set; }
}

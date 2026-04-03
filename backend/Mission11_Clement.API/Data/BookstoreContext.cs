// EF Core DbContext for the Bookstore.sqlite database. Wires the Book entity to table/column names from the scaffold.
using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace Mission11_Clement.API.Data;

public partial class BookstoreContext : DbContext
{
    public BookstoreContext(DbContextOptions<BookstoreContext> options)
        : base(options)
    {
    }

    // Maps to the Books table in SQLite.
    public virtual DbSet<Book> Books { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Book>(entity =>
        {
            // Matches index name from the generated database.
            entity.HasIndex(e => e.BookId, "IX_Books_BookID").IsUnique();

            // C# BookId / Isbn -> DB columns BookID / ISBN (case differs in SQLite).
            entity.Property(e => e.BookId).HasColumnName("BookID").ValueGeneratedOnAdd();
            entity.Property(e => e.Isbn).HasColumnName("ISBN");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    // Hook for additional partial class configuration if you split the context across files.
    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}

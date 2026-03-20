using Microsoft.EntityFrameworkCore;
using Mission11_Clement.API.Data;

var builder = WebApplication.CreateBuilder(args);

// Register API controllers and OpenAPI for local testing.
builder.Services.AddControllers();
builder.Services.AddOpenApi();

// Connect EF Core to the provided SQLite bookstore database.
builder.Services.AddDbContext<BookstoreContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("BookstoreConnection")));

// Allow requests from the React frontend running on Vite.
builder.Services.AddCors(options =>
{
    options.AddPolicy(
        name: "Frontend",
        policy =>
            policy.WithOrigins("http://localhost:3000")
                .AllowAnyHeader()
                .AllowAnyMethod()
    );
});

var app = builder.Build();

// Expose OpenAPI docs while developing.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseRouting();
app.UseCors("Frontend");
app.UseAuthorization();

app.MapControllers();

app.Run();

// API startup: EF Core (SQLite), CORS for the Vite dev server, controllers.
using Microsoft.EntityFrameworkCore;
using Mission11_Clement.API.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();

builder.Services.AddDbContext<BookstoreContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("BookstoreConnection")));

// Browser calls from the React app must match an allowed origin (include common Vite ports).
builder.Services.AddCors(options =>
{
    options.AddPolicy(
        name: "Frontend",
        policy =>
            policy.WithOrigins(
                "http://localhost:3000",
                "http://localhost:3001",
                "http://localhost:5173",
                "http://localhost:5174")
                .AllowAnyHeader()
                .AllowAnyMethod()
    );
});

var app = builder.Build();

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

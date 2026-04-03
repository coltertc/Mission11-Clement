// API startup: EF Core (SQLite), CORS (permissive so local Vite + hosted React both work), controllers.
using Microsoft.EntityFrameworkCore;
using Mission11_Clement.API.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();

// SQLite file: place Bookstore.sqlite next to Mission11_Clement.API.csproj; it is copied to bin on build.
builder.Services.AddDbContext<BookstoreContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("BookstoreConnection")));

// Allow SPA origins in dev and any origin when deployed (Azure Static Web App + API), matching WaterProject.
builder.Services.AddCors(options =>
{
    options.AddPolicy(
        name: "Frontend",
        policy =>
            policy.AllowAnyOrigin()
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

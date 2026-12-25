using System.Security.Claims;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<Db>(o => o.UseSqlServer(builder.Configuration.GetConnectionString("Db")));
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme).AddCookie(o =>
{
    o.Cookie.SameSite = SameSiteMode.Strict;
    // APIs should answer 401, not redirect to a login page
    o.Events.OnRedirectToLogin = c => { c.Response.StatusCode = 401; return Task.CompletedTask; };
});
builder.Services.AddAuthorization();
builder.Services.AddRateLimiter(o =>
{
    o.RejectionStatusCode = 429;
    o.AddPolicy("strict", c => RateLimitPartition.GetFixedWindowLimiter(
        c.Connection.RemoteIpAddress?.ToString() ?? "x",
        _ => new FixedWindowRateLimiterOptions { PermitLimit = 10, Window = TimeSpan.FromMinutes(1) }));
});
builder.WebHost.ConfigureKestrel(k => k.Limits.MaxRequestBodySize = 50_000_000);

var app = builder.Build();
var webRoot = Path.Combine(app.Environment.ContentRootPath, "wwwroot");
var uploads = Path.Combine(webRoot, "uploads");
Directory.CreateDirectory(uploads);

// Create the database and fill it with the current website text on first run
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<Db>();
    db.Database.EnsureCreated();
    // Adds any section that is not in the database yet; saved edits are kept
    var seed = JsonNode.Parse(File.ReadAllText(Path.Combine(AppContext.BaseDirectory, "seed.json")))!.AsObject();
    var have = db.Sections.Select(s => s.Key).ToList();
    foreach (var (key, value) in seed)
        if (!have.Contains(key)) db.Sections.Add(new Section { Key = key, Json = value!.ToJsonString() });
    db.SaveChanges();
}

app.UseStaticFiles();
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

// ---------- Public APIs (used by the website) ----------
app.MapGet("/api/content", async (Db db) =>
    (await db.Sections.ToListAsync()).ToDictionary(s => s.Key, s => JsonNode.Parse(s.Json)));

app.MapPost("/api/contact", async (ContactForm f, Db db) =>
{
    if (string.IsNullOrWhiteSpace(f.Name) || f.Email?.Contains('@') != true || string.IsNullOrWhiteSpace(f.Message)
        || f.Message.Length > 5000)
        return Results.BadRequest();
    db.Messages.Add(new Message { Name = f.Name, Email = f.Email, Phone = f.Phone, Service = f.Service, Text = f.Message, CreatedAt = DateTime.UtcNow });
    await db.SaveChangesAsync();
    return Results.Ok();
}).RequireRateLimiting("strict");

// ---------- Admin APIs ----------
app.MapPost("/api/login", async (Login login, HttpContext http, IConfiguration config) =>
{
    var password = config["Admin:Password"];
    if (string.IsNullOrEmpty(password) || login.Password != password) return Results.Unauthorized();
    var identity = new ClaimsIdentity([new Claim(ClaimTypes.Name, "admin")], CookieAuthenticationDefaults.AuthenticationScheme);
    await http.SignInAsync(new ClaimsPrincipal(identity));
    return Results.Ok();
}).RequireRateLimiting("strict");

var admin = app.MapGroup("/api/admin").RequireAuthorization();

admin.MapPut("/content/{key}", async (string key, JsonElement body, Db db) =>
{
    var section = await db.Sections.FindAsync(key);
    if (section is null) return Results.NotFound();
    section.Json = body.GetRawText();
    await db.SaveChangesAsync();
    return Results.Ok();
});

admin.MapPost("/upload", async (IFormFile file) =>
{
    string[] allowed = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".mp4", ".webm"];
    var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
    if (!allowed.Contains(ext)) return Results.BadRequest("File type not allowed");
    var name = $"{Guid.NewGuid():N}{ext}";
    await using var stream = File.Create(Path.Combine(uploads, name));
    await file.CopyToAsync(stream);
    return Results.Ok(new { url = $"/uploads/{name}" });
}).DisableAntiforgery();

admin.MapGet("/messages", async (Db db) => await db.Messages.OrderByDescending(m => m.Id).ToListAsync());

app.Run();

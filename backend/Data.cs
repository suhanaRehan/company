using Microsoft.EntityFrameworkCore;

public class Section { public string Key { get; set; } = ""; public string Json { get; set; } = ""; }
public class Message
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Email { get; set; } = "";
    public string? Phone { get; set; }
    public string? Service { get; set; }
    public string Text { get; set; } = "";
    public DateTime CreatedAt { get; set; }
}
public record ContactForm(string? Name, string? Email, string? Phone, string? Service, string? Message);
public record Login(string? Password);

public class Db(DbContextOptions<Db> options) : DbContext(options)
{
    public DbSet<Section> Sections => Set<Section>();
    public DbSet<Message> Messages => Set<Message>();
    protected override void OnModelCreating(ModelBuilder b) => b.Entity<Section>().HasKey(s => s.Key);
}

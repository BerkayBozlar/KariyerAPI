using Microsoft.EntityFrameworkCore;

namespace KariyerTakipAPI.Models
{
    // Sınıf adını dosya adınla (AppDbContext) aynı yaptık
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<ApplicationRecord> Applications { get; set; }
    }
}
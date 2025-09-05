using Microsoft.EntityFrameworkCore;
using ProductEngg.Models;

namespace ProductEngg.Data {
    public class ApplicationDbContext : DbContext {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) {}

        public DbSet<Customer> Customers { get; set; }
        public DbSet<Document> Documents { get; set; }
        public DbSet<EMIApplication> EMIApplications { get; set; }
        public DbSet<EMICardType> EMICardTypes { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder) {
            modelBuilder.Entity<Customer>()
                .HasMany(c => c.Documents)
                .WithOne()
                .HasForeignKey(d => d.CustomerId);

            modelBuilder.Entity<Customer>()
                .HasOne(c => c.Application)
                .WithOne()
                .HasForeignKey<EMIApplication>(a => a.CustomerId);
        }
    }
}

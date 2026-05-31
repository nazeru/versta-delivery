using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using VerstaDelivery.Api.Models;

namespace VerstaDelivery.Api.Data;

public sealed class OrderConfiguration : IEntityTypeConfiguration<Order>
{
    public void Configure(EntityTypeBuilder<Order> entity)
    {
        entity.ToTable("orders");

        entity.HasKey(x => x.Id);

        entity.HasIndex(x => x.OrderNumber)
            .IsUnique()
            .HasDatabaseName("ux_orders_order_number");

        entity.HasIndex(x => x.CreatedAt)
            .HasDatabaseName("ix_orders_created_at");

        entity.Property(x => x.Id)
            .HasColumnName("id");

        entity.Property(x => x.OrderNumber)
            .HasColumnName("order_number")
            .HasMaxLength(32)
            .IsRequired();

        entity.Property(x => x.SenderCity)
            .HasColumnName("sender_city")
            .HasMaxLength(100)
            .IsRequired();

        entity.Property(x => x.SenderAddress)
            .HasColumnName("sender_address")
            .HasMaxLength(300)
            .IsRequired();

        entity.Property(x => x.RecipientCity)
            .HasColumnName("recipient_city")
            .HasMaxLength(100)
            .IsRequired();

        entity.Property(x => x.RecipientAddress)
            .HasColumnName("recipient_address")
            .HasMaxLength(300)
            .IsRequired();

        entity.Property(x => x.CargoWeightKg)
            .HasColumnName("cargo_weight_kg")
            .HasPrecision(10, 3)
            .IsRequired();

        entity.ToTable(table =>
        {
            table.HasCheckConstraint("ck_orders_cargo_weight_positive", "cargo_weight_kg > 0");
        });

        entity.Property(x => x.PickupDate)
            .HasColumnName("pickup_date")
            .IsRequired();

        entity.Property(x => x.CreatedAt)
            .HasColumnName("created_at")
            .IsRequired();
    }
}

using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;
using VerstaDelivery.Api.Data;

#nullable disable

namespace VerstaDelivery.Api.Migrations;

[DbContext(typeof(AppDbContext))]
partial class AppDbContextModelSnapshot : ModelSnapshot
{
    protected override void BuildModel(ModelBuilder modelBuilder)
    {
#pragma warning disable 612, 618
        modelBuilder
            .HasAnnotation("ProductVersion", "9.0.0")
            .HasAnnotation("Relational:MaxIdentifierLength", 63);

        NpgsqlModelBuilderExtensions.UseIdentityByDefaultColumns(modelBuilder);

        modelBuilder.HasSequence<long>("order_number_seq");

        modelBuilder.Entity("VerstaDelivery.Api.Models.Order", entity =>
        {
            entity.Property<long>("Id")
                .ValueGeneratedOnAdd()
                .HasColumnType("bigint")
                .HasColumnName("id");

            NpgsqlPropertyBuilderExtensions.UseIdentityByDefaultColumn(entity.Property<long>("Id"));

            entity.Property<decimal>("CargoWeightKg")
                .HasPrecision(10, 3)
                .HasColumnType("numeric(10,3)")
                .HasColumnName("cargo_weight_kg");

            entity.Property<DateTime>("CreatedAt")
                .HasColumnType("timestamp with time zone")
                .HasColumnName("created_at");

            entity.Property<string>("OrderNumber")
                .IsRequired()
                .HasMaxLength(32)
                .HasColumnType("character varying(32)")
                .HasColumnName("order_number");

            entity.Property<DateOnly>("PickupDate")
                .HasColumnType("date")
                .HasColumnName("pickup_date");

            entity.Property<string>("RecipientAddress")
                .IsRequired()
                .HasMaxLength(300)
                .HasColumnType("character varying(300)")
                .HasColumnName("recipient_address");

            entity.Property<string>("RecipientCity")
                .IsRequired()
                .HasMaxLength(100)
                .HasColumnType("character varying(100)")
                .HasColumnName("recipient_city");

            entity.Property<string>("SenderAddress")
                .IsRequired()
                .HasMaxLength(300)
                .HasColumnType("character varying(300)")
                .HasColumnName("sender_address");

            entity.Property<string>("SenderCity")
                .IsRequired()
                .HasMaxLength(100)
                .HasColumnType("character varying(100)")
                .HasColumnName("sender_city");

            entity.HasKey("Id");

            entity.HasIndex("CreatedAt")
                .HasDatabaseName("ix_orders_created_at");

            entity.HasIndex("OrderNumber")
                .IsUnique()
                .HasDatabaseName("ux_orders_order_number");

            entity.ToTable("orders", table =>
            {
                table.HasCheckConstraint("ck_orders_cargo_weight_positive", "cargo_weight_kg > 0");
            });
        });
#pragma warning restore 612, 618
    }
}

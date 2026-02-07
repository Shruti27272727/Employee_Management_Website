using System;
using System.Collections.Generic;
using App1.Server.Models.entities;
using Microsoft.EntityFrameworkCore;

namespace App1.Server.Context;

public partial class TrainingEdotContext : DbContext
{
    public TrainingEdotContext()
    {
    }

    public TrainingEdotContext(DbContextOptions<TrainingEdotContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Country> Countries { get; set; }

    public virtual DbSet<Department> Departments { get; set; }
    public virtual DbSet<UserHobbiesBridge> UserHobbiesBridge { get; set; } = null!;

    public virtual DbSet<Hobby> Hobbies { get; set; }

    public virtual DbSet<User> Users { get; set; }

    public virtual DbSet<UserFamily> UserFamilies { get; set; }

    public virtual DbSet<UserFile> UserFiles { get; set; }

    public virtual DbSet<UserHobbiesBridge> UserHobbiesBridges { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
{
    if (!optionsBuilder.IsConfigured)
    {
        optionsBuilder
            .UseLazyLoadingProxies()  // ✅ Enable lazy loading
            .UseSqlServer("Your_Connection_String_Here");
    }
}
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Country>(entity =>
        {
            entity.HasKey(e => e.CountryId).HasName("PK__Country__10D1609F77D40DBB");

            entity.ToTable("Country");

            entity.Property(e => e.CountryCode).HasMaxLength(5);
            entity.Property(e => e.CountryName).HasMaxLength(50);
        });

        modelBuilder.Entity<Department>(entity =>
        {
            entity.HasKey(e => e.Departmentsid).HasName("PK__Departme__B8AD0BC18064876A");

            entity.Property(e => e.Departmentsid).HasColumnName("departmentsid");
            entity.Property(e => e.CreatedBy).HasColumnName("createdBy");
            entity.Property(e => e.CreatedOn)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("createdOn");
            entity.Property(e => e.DepartmentName)
                .HasMaxLength(100)
                .HasColumnName("departmentName");
            entity.Property(e => e.EditedBy).HasColumnName("editedBy");
            entity.Property(e => e.EditedOn)
                .HasColumnType("datetime")
                .HasColumnName("editedOn");
            entity.Property(e => e.IsActive)
                .HasDefaultValueSql("((1))")
                .HasColumnName("isActive");

            entity.HasOne(d => d.CreatedByNavigation).WithMany(p => p.DepartmentCreatedByNavigations)
                .HasForeignKey(d => d.CreatedBy)
                .HasConstraintName("FK_Departments_CreatedBy");

            entity.HasOne(d => d.EditedByNavigation).WithMany(p => p.DepartmentEditedByNavigations)
                .HasForeignKey(d => d.EditedBy)
                .HasConstraintName("FK_Departments_EditedBy");
        });

        modelBuilder.Entity<Hobby>(entity =>
        {
            entity.HasKey(e => e.HobbyId).HasName("PK__Hobbies__0ABE0BCFE912248D");

            entity.Property(e => e.CreatedOn)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("createdOn");
            entity.Property(e => e.HobbyName).HasMaxLength(50);
        });

        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(e => e.Usersid).HasName("PK__Users__788CD93DA307EAC3");

            entity.HasIndex(e => e.UserName, "UQ__Users__66DCF95C6737063D").IsUnique();

            entity.HasIndex(e => e.Email, "UQ__Users__AB6E61647F4ABCF6").IsUnique();

            entity.Property(e => e.Usersid).HasColumnName("usersid");
            entity.Property(e => e.Country)
                .HasMaxLength(50)
                .HasColumnName("country");
            entity.Property(e => e.CreatedBy).HasColumnName("createdBy");
            entity.Property(e => e.CreatedOn)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("createdOn");
            entity.Property(e => e.DateOfBirth)
                .HasColumnType("date")
                .HasColumnName("dateOfBirth");
            entity.Property(e => e.Departmentsid).HasColumnName("departmentsid");
            entity.Property(e => e.EditedBy).HasColumnName("editedBy");
            entity.Property(e => e.EditedOn)
                .HasColumnType("datetime")
                .HasColumnName("editedOn");
            entity.Property(e => e.Email)
                .HasMaxLength(100)
                .HasColumnName("email");
            entity.Property(e => e.FirstName)
                .HasMaxLength(50)
                .HasColumnName("firstName");
            entity.Property(e => e.Image).HasColumnName("image");
            entity.Property(e => e.IsActive)
                .HasDefaultValueSql("((1))")
                .HasColumnName("isActive");
            entity.Property(e => e.LastName)
                .HasMaxLength(50)
                .HasColumnName("lastName");
            entity.Property(e => e.Password)
                .HasMaxLength(255)
                .HasColumnName("password");
            entity.Property(e => e.PhoneNumber)
                .HasMaxLength(20)
                .HasColumnName("phoneNumber");
            entity.Property(e => e.Salary)
                .HasColumnType("decimal(12, 2)")
                .HasColumnName("salary");
            entity.Property(e => e.UserName)
                .HasMaxLength(50)
                .HasColumnName("userName");

            entity.HasOne(d => d.CreatedByNavigation).WithMany(p => p.InverseCreatedByNavigation)
                .HasForeignKey(d => d.CreatedBy)
                .HasConstraintName("FK_User_CreatedBy");

            entity.HasOne(d => d.Departments).WithMany(p => p.Users)
                .HasForeignKey(d => d.Departmentsid)
                .OnDelete(DeleteBehavior.Cascade)

                .HasConstraintName("FK_User_Departments");

            entity.HasOne(d => d.EditedByNavigation).WithMany(p => p.InverseEditedByNavigation)
                .HasForeignKey(d => d.EditedBy)
                .HasConstraintName("FK_User_EditedBy");
        });


        modelBuilder.Entity<UserFamily>(entity =>
        {
            entity.HasKey(e => e.UserFamilyId).HasName("PK__UserFami__4E05936F5F8AE7D9");

            entity.ToTable("UserFamily");

            entity.Property(e => e.Contact)
                .HasMaxLength(20)
                .HasColumnName("contact");
            entity.Property(e => e.FirstName)
                .HasMaxLength(50)
                .HasColumnName("firstName");
            entity.Property(e => e.LastName)
                .HasMaxLength(50)
                .HasColumnName("lastName");
            entity.Property(e => e.Relation)
                .HasMaxLength(50)
                .HasColumnName("relation");
            entity.Property(e => e.UserId).HasColumnName("userId");

            entity.HasOne(d => d.User).WithMany(p => p.UserFamilies)
                .HasForeignKey(d => d.UserId)
                  .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("FK_UserFamily_User");
        });

        modelBuilder.Entity<UserFile>(entity =>
        {
            entity.HasKey(e => e.UserFilesId).HasName("PK__UserFile__7585A51B9B012E35");

            entity.Property(e => e.CreatedBy).HasColumnName("createdBy");
            entity.Property(e => e.CreatedOn)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("createdOn");
            entity.Property(e => e.EditedBy).HasColumnName("editedBy");
            entity.Property(e => e.EditedOn)
                .HasColumnType("datetime")
                .HasColumnName("editedOn");
            entity.Property(e => e.FileContent).HasColumnName("fileContent");
            entity.Property(e => e.FileName)
                .HasMaxLength(255)
                .HasColumnName("fileName");
            entity.Property(e => e.FileSize).HasColumnName("fileSize");
            entity.Property(e => e.FileType)
                .HasMaxLength(50)
                .HasColumnName("fileType");
            entity.Property(e => e.UserId).HasColumnName("userId");

            entity.HasOne(d => d.CreatedByNavigation).WithMany(p => p.UserFileCreatedByNavigations)
                .HasForeignKey(d => d.CreatedBy)
                .HasConstraintName("FK_UserFiles_CreatedBy");

            entity.HasOne(d => d.EditedByNavigation).WithMany(p => p.UserFileEditedByNavigations)
                .HasForeignKey(d => d.EditedBy)
                .HasConstraintName("FK_UserFiles_EditedBy");

            entity.HasOne(d => d.User).WithMany(p => p.UserFileUsers)
                .HasForeignKey(d => d.UserId)
               .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("FK_UserFiles_User");
        });

        modelBuilder.Entity<UserHobbiesBridge>(entity =>
        {
            entity.HasKey(e => e.UserHobbiesBridge1).HasName("PK__UserHobb__CB3D049CDBE8608E");

            entity.ToTable("UserHobbiesBridge");

            entity.HasIndex(e => new { e.UserId, e.HobbyId }, "UQ_User_Hobby").IsUnique();

            entity.Property(e => e.UserHobbiesBridge1).HasColumnName("UserHobbiesBridge");
            entity.Property(e => e.HobbyId).HasColumnName("hobbyId");
            entity.Property(e => e.UserId).HasColumnName("userId");

            entity.HasOne(d => d.Hobby).WithMany(p => p.UserHobbiesBridges)
                .HasForeignKey(d => d.HobbyId)
                  .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("FK_UHB_Hobby");

            entity.HasOne(d => d.User).WithMany(p => p.UserHobbiesBridges)
                .HasForeignKey(d => d.UserId)
               .OnDelete(DeleteBehavior.Cascade)

                .HasConstraintName("FK_UHB_User");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}

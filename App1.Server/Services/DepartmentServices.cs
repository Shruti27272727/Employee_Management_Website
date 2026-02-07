using App1.Server.Context;
using App1.Shared.DTOs;
using App1.Server.Models.entities;
using Microsoft.EntityFrameworkCore;

namespace App1.Server.Services
{
    public class DepartmentService : IDepartmentService
    {
        private readonly TrainingEdotContext _context;

        public DepartmentService(TrainingEdotContext context)
        {
            _context = context ?? throw new ArgumentNullException(nameof(context));
        }

        // GET ALL ACTIVE DEPARTMENTS
        public async Task<List<DepartmentDto>> GetAllDepartmentsAsync(int? includeDepartmentId = null)
        {
            var query = _context.Departments.AsQueryable();

            // Normal case: only active departments
            query = query.Where(d => d.IsActive == true);

            // Edit case: include user's department even if inactive
            if (includeDepartmentId.HasValue)
            {
                query = query.Union(
                    _context.Departments.Where(d => d.Departmentsid == includeDepartmentId.Value)
                );
            }

            return await query
                .Distinct()
                .Select(d => new DepartmentDto
                {
                    Id = d.Departmentsid,
                    Department = d.DepartmentName ?? string.Empty,
                    IsActive = d.IsActive ?? true,
                    CreateDate = d.CreatedOn
                })
                .ToListAsync();
        }


        // GET DEPARTMENT BY ID
        public async Task<DepartmentDto?> GetDepartmentByIdAsync(int id)
        {
            return await _context.Departments
                .Where(d => d.Departmentsid == id)
                .Select(d => new DepartmentDto
                {
                    Id = d.Departmentsid,
                    Department = d.DepartmentName ?? string.Empty,
                    IsActive = d.IsActive ?? true,
                    CreateDate = d.CreatedOn
                })
                .FirstOrDefaultAsync();
        }

        public async Task<List<DepartmentDto>> GetDepartmentsForEditUserAsync(int departmentId)
        {
            return await _context.Departments
                .Where(d => d.IsActive == true || d.Departmentsid == departmentId)
                .Select(d => new DepartmentDto
                {
                    Id = d.Departmentsid,
                    Department = d.DepartmentName ?? string.Empty,
                    IsActive = d.IsActive ?? true
                })
                .ToListAsync();
        }



        // ✅ ALL departments (active + inactive)
        public async Task<List<DepartmentDto>> GetAllDepartmentsIncludingInactiveAsync()
        {
            return await _context.Departments
                .Select(d => new DepartmentDto
                {
                    Id = d.Departmentsid,
                    Department = d.DepartmentName ?? string.Empty,
                    IsActive = d.IsActive ?? true,
                    CreateDate = d.CreatedOn
                })
                .ToListAsync();
        }

        // CREATE DEPARTMENT
        public async Task<DepartmentDto> CreateDepartmentAsync(DepartmentDto dto)
        {
            var dept = new Department
            {
                Description = dto.Description,
                DepartmentName = dto.Department ?? string.Empty,
                IsActive = dto.IsActive,
                CreatedOn = DateTime.Now
            };

            _context.Departments.Add(dept);
            await _context.SaveChangesAsync();

            dto.Id = dept.Departmentsid;
            dto.CreateDate = dept.CreatedOn;
            return dto;
        }

        // UPDATE DEPARTMENT
        public async Task<bool> UpdateDepartmentAsync(int id, DepartmentDto dto)
        {
            var dept = await _context.Departments.FindAsync(id);
            if (dept == null) return false;

            dept.DepartmentName = dto.Department ?? string.Empty;

            dept.IsActive = dto.IsActive;
            dept.EditedOn = DateTime.Now;

            await _context.SaveChangesAsync();
            return true;
        }

        // DELETE DEPARTMENT (soft delete)
        

        public async Task<bool> DeleteDepartmentAsync(int id)
        {
            var dept = await _context.Departments.FindAsync(id);
            if (dept == null) return false;

            _context.Departments.Remove(dept); // actually deletes the row
            await _context.SaveChangesAsync();
            return true;
        }
    } }
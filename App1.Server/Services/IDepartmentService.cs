using App1.Shared.DTOs;

namespace App1.Server.Services
{
    public interface IDepartmentService
    {
        /// <summary>
        /// Get all active departments.
        /// Optionally include a specific department even if inactive (for edit scenarios).
        /// </summary>
        /// <param name="includeId">ID of a department to include even if inactive</param>
        Task<List<DepartmentDto>> GetAllDepartmentsAsync(int? includeId = null);

        // Get a single department by ID
        Task<DepartmentDto?> GetDepartmentByIdAsync(int id);

        Task<List<DepartmentDto>> GetAllDepartmentsIncludingInactiveAsync();
        // Create a new department
        Task<DepartmentDto> CreateDepartmentAsync(DepartmentDto dto);

        // Update an existing department
        Task<bool> UpdateDepartmentAsync(int id, DepartmentDto dto);
        Task<List<DepartmentDto>> GetDepartmentsForEditUserAsync(int departmentId);
        // Delete a department (soft delete)
        Task<bool> DeleteDepartmentAsync(int id);
    }
}

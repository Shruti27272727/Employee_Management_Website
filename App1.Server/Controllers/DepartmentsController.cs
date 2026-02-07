using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using App1.Server.Context;
using App1.Shared.DTOs;
using App1.Server.Models.entities;
using App1.Server.Services; // Make sure you have IDepartmentService injected

namespace App1.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DepartmentsController : ControllerBase
    {
        private readonly IDepartmentService _departmentService;

        public DepartmentsController(IDepartmentService departmentService)
        {
            _departmentService = departmentService;
        }

        // GET: api/departments/GetAllDepartments
        [HttpGet("GetAllDepartments")]
        public async Task<IActionResult> GetAllDepartments()
        {
            var departments = await _departmentService.GetAllDepartmentsAsync();
            return Ok(departments); // Now includes CreateDate
        }

        // POST: api/departments/Create
        [HttpPost("Create")]
        public async Task<IActionResult> Create([FromBody] DepartmentDto dto)
        {
            if (dto == null)
                return BadRequest("Department data is required");

            var created = await _departmentService.CreateDepartmentAsync(dto);
            return Ok(created); // returned DTO now includes CreateDate
        }
    }
}

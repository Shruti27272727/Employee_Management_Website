using App1.Server.Services;
using App1.Shared.DTOs;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class DepartmentsController : ControllerBase
{
    private readonly IDepartmentService _departmentService;

    public DepartmentsController(IDepartmentService departmentService)
    {
        _departmentService = departmentService;
    }

    // ✅ ACTIVE ONLY (used in dropdowns)
    [HttpGet("GetActive")]
    public async Task<IActionResult> GetActive()
    {
        var depts = await _departmentService.GetAllDepartmentsAsync();
        return Ok(depts);
    }






    // ✅ ALL (used in Department management page)
    [HttpGet("all")]
    public async Task<IActionResult> GetAllIncludingInactive()
    {
        var depts = await _departmentService.GetAllDepartmentsIncludingInactiveAsync();
        return Ok(depts);
    }

    [HttpGet("GetById/{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var dept = await _departmentService.GetDepartmentByIdAsync(id);
        if (dept == null) return NotFound();
        return Ok(dept);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] DepartmentDto dto)
    {
        if (dto == null) return BadRequest("Department data is null");
        return Ok(await _departmentService.CreateDepartmentAsync(dto));
    }

    [HttpPost("update/{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] DepartmentDto dto)
    {
        if (dto == null) return BadRequest("Department data is null");
        var updated = await _departmentService.UpdateDepartmentAsync(id, dto);
        if (!updated) return NotFound();
        return Ok();
    }

    [HttpGet("ForEditUser/{id}")]
    public async Task<IActionResult> GetForEditUser(int id)
    {
        var depts = await _departmentService.GetDepartmentsForEditUserAsync(id);
        return Ok(depts);
    }

    [HttpDelete("Delete/{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _departmentService.DeleteDepartmentAsync(id);
        if (!deleted) return NotFound();
        return Ok();
    }
}

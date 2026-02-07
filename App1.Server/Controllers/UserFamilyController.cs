using App1.Shared.DTOs;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class UserFamiliesController : ControllerBase
{
    private readonly IUserFamilyService _service;

    public UserFamiliesController(IUserFamilyService service)
    {
        _service = service;
    }

    // 🔹 GET: api/UserFamilies/user/5
    [HttpGet("user/{userId}")]
    public async Task<IActionResult> GetByUser(int userId)
    {
        var result = await _service.GetByUserIdAsync(userId);
        return Ok(result);
    }

    // 🔹 POST
    [HttpPost]
    public async Task<IActionResult> Create(UserFamilyDto dto)
    {
        var result = await _service.CreateAsync(dto);
        return Ok(result);
    }

    // 🔹 PUT: api/UserFamilies/5
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, UserFamilyDto dto)
    {
        var updated = await _service.UpdateAsync(id, dto);
        if (!updated) return NotFound();

        return NoContent();
    }

    // 🔹 DELETE: api/UserFamilies/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _service.DeleteAsync(id);
        if (!deleted) return NotFound();

        return NoContent();
    }
}

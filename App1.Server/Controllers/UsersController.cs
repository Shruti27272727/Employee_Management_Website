using App1.Server.Models.entities;
using App1.Server.Services;
using App1.Shared.DTOs; // Add this using directive at the top
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly IUserService _userService;

    public UsersController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpGet("GetUsers")]
    public async Task<IActionResult> GetUsers()
    {
        var users = await _userService.GetAllUsersAsync();

        return Ok(users);
    }

    [HttpGet("GetUser/{id}")]
    public async Task<IActionResult> GetUser(int id)
    {
        var user = await _userService.GetUserByIdAsync(id);

        if (user == null) return NotFound();
        return Ok(user);
    }
    [HttpPost("CreateUser")]
    public async Task<IActionResult> CreateUser([FromBody] UserDtoModels userDto)
    {
        if (userDto == null)
            return BadRequest("User data is required");

        var createdUser = await _userService.CreateUpdateDeleteUserAsync(userDto);
        return CreatedAtAction(nameof(GetUser), new { id = createdUser.Id }, createdUser);
    }
 [HttpGet("GetHobbies")]
public async Task<IActionResult> GetHobbies()
{
    var hobbies = await _userService.GetHobbiesAsync();
    return Ok(hobbies);
}

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        if (request == null || string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
            return BadRequest(new { success = false, message = "Email and password are required" });

        try
        {
            var (success, message, user) = await _userService.LoginAsync(request.Email, request.Password);
            return Ok(new { success, message, user });
        }
        catch (Exception ex)
        {
            // log ex
            return StatusCode(500, new { success = false, message = "Server error. Try again later." });
        }
    
}
   

    [HttpDelete("DeleteUser/{id}")]
    public async Task<IActionResult> DeleteUser(int id)
    {
        var deleted = await _userService.DeleteUserAsync(id);
        if (!deleted) return NotFound();
        return NoContent();
    }
}

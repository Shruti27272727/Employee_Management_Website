using App1.Shared.DTOs;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace App1.Server.Services
{
    public interface IUserService
    {
        // Get all users
        Task<List<UserDtoModels>> GetAllUsersAsync();
        
        // Get a single user by ID
        Task<UserDtoModels?> GetUserByIdAsync(int id);

        /// <summary>
        /// SP 3/2/2026=> Creates, updates, or deletes a user based on the DTO properties.
        /// For delete, you can set a flag in DTO like IsDeleted = true.
        /// </summary>
        Task<UserDtoModels> CreateUpdateDeleteUserAsync(UserDtoModels userDto);
        // Update an existing user
        Task<List<HobbyModel>> GetHobbiesAsync();
        Task<(bool Success, string Message, UserDtoModels? User)> LoginAsync(string email, string password);
        // Delete a user

        Task<bool> DeleteUserAsync(int id);
    }
}

using App1.Shared.DTOs;

public interface IUserFamilyService
{
    Task<List<UserFamilyDto>> GetByUserIdAsync(int userId);
    Task<UserFamilyDto> CreateAsync(UserFamilyDto dto);
    Task<bool> UpdateAsync(int id, UserFamilyDto dto);
    Task<bool> DeleteAsync(int id);
}

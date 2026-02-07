using App1.Server.Context;
using App1.Server.Models.entities;
using App1.Shared.DTOs;
using Microsoft.EntityFrameworkCore;

public class UserFamilyService : IUserFamilyService
{
    private readonly TrainingEdotContext _context;

    public UserFamilyService(TrainingEdotContext context)
    {
        _context = context;
    }

    // 🔹 GET families by UserId
    public async Task<List<UserFamilyDto>> GetByUserIdAsync(int userId)
    {
        return await _context.UserFamilies
            .AsNoTracking()
            .Where(f => f.UserId == userId)
            .Select(f => new UserFamilyDto
            {
                UserFamilyId = f.UserFamilyId,
                UserId = f.UserId,
                FirstName = f.FirstName,
                LastName = f.LastName,
                Contact = f.Contact,
                Relation = f.Relation
            })
            .ToListAsync();
    }

    // 🔹 CREATE
    public async Task<UserFamilyDto> CreateAsync(UserFamilyDto dto)
    {
        var entity = new UserFamily
        {
            UserId = dto.UserId,
            FirstName = dto.FirstName,
            LastName = dto.LastName,
            Contact = dto.Contact,
            Relation = dto.Relation
        };

        _context.UserFamilies.Add(entity);
        await _context.SaveChangesAsync();

        dto.UserFamilyId = entity.UserFamilyId;
        return dto;
    }

    // 🔹 UPDATE
    public async Task<bool> UpdateAsync(int id, UserFamilyDto dto)
    {
        var family = await _context.UserFamilies.FindAsync(id);
        if (family == null) return false;

        family.FirstName = dto.FirstName;
        family.LastName = dto.LastName;
        family.Contact = dto.Contact;
        family.Relation = dto.Relation;

        await _context.SaveChangesAsync();
        return true;
    }

    // 🔹 DELETE
    public async Task<bool> DeleteAsync(int id)
    {
        var family = await _context.UserFamilies.FindAsync(id);
        if (family == null) return false;

        _context.UserFamilies.Remove(family);
        await _context.SaveChangesAsync();
        return true;
    }
}

using App1.Server.Helpers;
using App1.Server.Context;
using App1.Server.Models.entities;
using App1.Shared.DTOs;
using Microsoft.EntityFrameworkCore;

namespace App1.Server.Services
{
    public class UserService : IUserService
    {
        private readonly TrainingEdotContext _context;

        public UserService(TrainingEdotContext context)
        {
            _context = context ?? throw new ArgumentNullException(nameof(context));
        }

        // =========================
        // HELPER METHODS
        // =========================
        // 1️⃣ The helper method
        private void UpdateAddDetails(UserFamily entity, UserFamilyDto dto)
        {
            if (entity == null || dto == null) return;

            entity.FirstName = dto.FirstName ?? string.Empty;
            entity.LastName = dto.LastName ?? string.Empty;
            entity.Contact = dto.Contact ?? string.Empty;
            entity.Relation = dto.Relation ?? string.Empty;
        }

        private async Task SyncUserHobbiesAsync(int userId, List<int> hobbyIds)
        {


            var existingHobbies =await _context.UserHobbiesBridge.Where(x=>x.UserId==userId).ToListAsync();

            // Remove unselected hobbies
            var toRemove = existingHobbies
                .Where(uh => !hobbyIds.Contains(uh.HobbyId))
                .ToList();

            if (toRemove?.Count>0)
                _context.UserHobbiesBridge.RemoveRange(toRemove);

            // Add newly selected hobbies
            var toAdd = hobbyIds
                .Where(id => !existingHobbies.Any(uh => uh.HobbyId == id))
                .Select(id => new UserHobbiesBridge
                {
                    UserId = userId,
                    HobbyId = id
                })
                .ToList();

            if (toAdd?.Count>0)
                _context.UserHobbiesBridge.AddRange(toAdd);

            // Final save only if there are changes
                await _context.SaveChangesAsync();
        }



        // =========================
        // GET ALL USERS
        // =========================
        public async Task<List<UserDtoModels>> GetAllUsersAsync()
        {
            try
            {
                if (_context.Users == null) return new List<UserDtoModels>();

                return await _context.Users
                    .AsNoTracking()
                    .Include(u => u.Departments)
                    .Include(u => u.UserFamilies)
                    .Include(u => u.UserHobbiesBridges)
                        .ThenInclude(uh => uh.Hobby)

                    .Select(u => new UserDtoModels
                    {
                        Id = u.Usersid,
                        FirstName = u.FirstName ?? string.Empty,
                        LastName = u.LastName ?? string.Empty,
                        UserName = u.UserName ?? string.Empty,
                        Email = u.Email ?? string.Empty,
                        Country = u.Country ?? string.Empty,
                        PhoneNumber = u.PhoneNumber ?? string.Empty,
                        Salary = u.Salary,
                        DepartmentId = u.Departmentsid,
                        DepartmentDisplay = u.Departments != null ? u.Departments.DepartmentName : string.Empty,
                        IsActive = u.IsActive ?? true,
                        Gender = u.Gender ? "Male" : "Female",
                        CreatedDate = u.CreatedOn ?? DateTime.UtcNow,
                    })
                    .ToListAsync();
            }
            catch (Exception ex)
            {
                throw new ApplicationException("Error fetching users", ex);
            }
        }

        // =========================
        // GET USER BY ID
        // =========================
        public async Task<UserDtoModels?> GetUserByIdAsync(int id)
        {
            if (id <= 0) throw new ArgumentOutOfRangeException(nameof(id));

            if (_context.Users == null) return null;

            try
            {
                var user = await _context.Users
                    .AsNoTracking()
                    .Include(u => u.Departments)

                    .Include(u => u.UserFamilies)
                    .Include(u => u.UserHobbiesBridges)
                        .ThenInclude(uh => uh.Hobby)
                    .Where(u => u.Usersid == id)
                    .Select(u => new UserDtoModels
                    {
                        Id = u.Usersid,
                        FirstName = u.FirstName ?? string.Empty,
                        LastName = u.LastName ?? string.Empty,
                        UserName = u.UserName ?? string.Empty,
                        Email = u.Email ?? string.Empty,
                        Password = string.Empty,
                        Salary = u.Salary,
                        Country = u.Country ?? string.Empty,
                        PhoneNumber = u.PhoneNumber ?? string.Empty,
                        DepartmentId = u.Departmentsid,
                        DepartmentDisplay = u.Departments != null && u.Departments.DepartmentName != null
    ? u.Departments.DepartmentName
    : string.Empty,

                        IsActive = u.IsActive ?? true,
                        Gender = u.Gender ? "Male" : "Female",
                        DateOfBirth = u.DateOfBirth,
                        CreatedDate = u.CreatedOn ?? DateTime.UtcNow,
                        Image = u.Image ?? string.Empty,
                        Hobbies = u.UserHobbiesBridges != null
    ? u.UserHobbiesBridges
        .Where(h => h.Hobby != null && h.Hobby.HobbyName != null)
        .Select(h => new HobbyModel
        {
           HobbyName = h.Hobby.HobbyName,
            HobbyId = (int)h.HobbyId,
            IsChecked =true// ✅ Use ?? to convert nullable int to int
        })
        .ToList()
    : new List<HobbyModel>(),


                        FamilyMembers = u.UserFamilies != null
    ? u.UserFamilies
        .Select(f => new UserFamilyDto
        {
            UserFamilyId = f.UserFamilyId,
            UserId = f.UserId,
            FirstName = f.FirstName ?? string.Empty,
            LastName = f.LastName ?? string.Empty,
            Contact = f.Contact ?? string.Empty,
            Relation = f.Relation ?? string.Empty
        })
        .ToList()
    : new List<UserFamilyDto>(),

                    })

                    .FirstOrDefaultAsync();

                return user;
            }
            catch (Exception ex)
            {
                throw new ApplicationException($"Error fetching user with id {id}", ex);
            }
        }

        // =========================
        // CREATE / UPDATE USER
        // =========================
        public async Task<UserDtoModels> CreateUpdateDeleteUserAsync(UserDtoModels dto)
        {
            try
            {
                if (dto == null) return null;

                User user;

                // Existing user: load including navigation properties
                var userData = await _context.Users
                      .FirstOrDefaultAsync(u => u.Usersid == dto.Id);

                if (userData == null)
                {


                    // New user
                    user = new User
                    {
                        CreatedBy = dto.CreatedBy ?? 1,
                        CreatedOn = DateTime.UtcNow
                    };
                    await _context.Users.AddAsync(user);

                }
                else
                {
                    user = userData;
                    user.EditedOn = DateTime.UtcNow;
                }

                // Update user fields
                user.FirstName = dto.FirstName ?? string.Empty;
                user.LastName = dto.LastName ?? string.Empty;
                user.UserName = dto.UserName ?? string.Empty;
                user.Email = dto.Email ?? string.Empty;
                if (!string.IsNullOrWhiteSpace(dto.Password))
                {
                    // Decrypt AES password from frontend and store plaintext
                    user.Password = PasswordHelper.DecryptPassword(dto.Password);
                }



                if (!string.IsNullOrWhiteSpace(dto.Image))
                {
                    user.Image = dto.Image; // ✅ Save image
                }

                user.Salary = dto.Salary;
                user.Country = dto.Country ?? string.Empty;
                user.PhoneNumber = dto.PhoneNumber ?? string.Empty;
                user.Departmentsid = dto.DepartmentId;
                user.Gender = string.Equals(dto.Gender, "Male", StringComparison.OrdinalIgnoreCase);
                user.IsActive = dto.IsActive;
                user.DateOfBirth = dto.DateOfBirth;



                // ✅ Save immediately to generate Usersid for FK
                await _context.SaveChangesAsync();

                dto.Id = user.Usersid;

                // Now we can safely sync hobbies and family
                
                    await SyncUserHobbiesAsync(dto.Id, dto.HobbyIds);

                if (dto.FamilyMembers.Count > 0)
                    await AddUpdateFamilyMembers(user.Usersid, dto.FamilyMembers);

              //  await _context.SaveChangesAsync();
                return dto;
            }
            catch (Exception ex)
            {
                Console.WriteLine("Create/Update user error: " + ex.ToString());
                throw new ApplicationException("Failed to create or update user. See server logs for details.", ex);
            }

        }


        // =========================
        // HELPER METHOD: SYNC FAMILY
        // =========================
        private async Task AddUpdateFamilyMembers(int userId, List<UserFamilyDto> familyDtos)
        {

            if (familyDtos == null) return;

            var existingFamily = await _context.UserFamilies
                .Where(f => f.UserId == userId)
                .ToListAsync();

            var toRemove = existingFamily
                .Where(f => !familyDtos.Any(d => d.UserFamilyId == f.UserFamilyId))
                .ToList();

            if (toRemove.Any())
                _context.UserFamilies.RemoveRange(toRemove);

            foreach (var dto in familyDtos)
            {
                var existing = existingFamily.FirstOrDefault(f => f.UserFamilyId == dto.UserFamilyId);

                if (existing != null)
                {
               
                        UpdateAddDetails(existing, dto);
                }
                else
                {
                    var newFamily = new UserFamily { UserId = userId };
                    UpdateAddDetails(newFamily, dto);
                    await _context.UserFamilies.AddAsync(newFamily);
                }
            }

            await _context.SaveChangesAsync();
        }

        public async Task<List<HobbyModel>> GetHobbiesAsync()
        {
            return await _context.Hobbies
                .Select(h => new HobbyModel
                {
                    HobbyId = h.HobbyId,          // ✅ FIX HERE
                    HobbyName = h.HobbyName,
                    IsChecked=false// ✅ FIX HERE
                })
                .ToListAsync();
        }

        public async Task<(bool Success, string Message, UserDtoModels? User)> LoginAsync(
     string email,
     string password)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password))
                    return (false, "Email and password are required", null);

                var userEntity = await _context.Users
                    .Include(u => u.Departments)
                    .FirstOrDefaultAsync(u => u.Email == email);

                if (userEntity == null)
                    return (false, "Invalid email or password", null);

                // Decrypt AES password received from frontend
                var decryptedPassword = PasswordHelper.DecryptPassword(password);

                if (decryptedPassword != userEntity.Password)
                    return (false, "Invalid email or password", null);


                if (!(userEntity.IsActive ?? false))
                    return (false, "User is inactive", null);

                var dto = new UserDtoModels
                {
                    Id = userEntity.Usersid,
                    Email = userEntity.Email ?? string.Empty,
                    DepartmentId = userEntity.Departmentsid,
                    DepartmentDisplay = userEntity.Departments?.DepartmentName ?? string.Empty,
                    FirstName = userEntity.FirstName ?? string.Empty,
                    LastName = userEntity.LastName ?? string.Empty,
                    Password = string.Empty
                };

                return (true, "Login successful", dto);
            }
            catch (Exception ex)
            {
                Console.WriteLine("ERROR: " + ex.ToString());
                return (false, ex.Message, null);

            }


        }

        public async Task<bool> DeleteUserAsync(int id)
        {
            if (id <= 0) throw new ArgumentOutOfRangeException(nameof(id), "User Id must be greater than 0.");

            try
            {
                var user = await _context.Users.FirstOrDefaultAsync(u => u.Usersid == id);
                if (user == null) return false;

                _context.Users.Remove(user);
                await _context.SaveChangesAsync();

                return true;
            }
            catch (DbUpdateException dbEx)
            {
                throw new ApplicationException($"Database error deleting user with id {id}.", dbEx);
            }
            catch (Exception ex)
            {
                throw new ApplicationException($"Error deleting user with id {id}.", ex);
            }
        }
    }
}

using System;
using System.Collections.Generic;

namespace App1.Shared.DTOs
{
    // DTO for a family member
    public class FamilyMemberDto
    {
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string Contact { get; set; } = string.Empty;
        public string Relation { get; set; } = string.Empty;
    }

    public class LoginRequest
    {public string FullName { get; set; } = string.Empty;

        public string Email { get; set; }
        public string Password { get; set; }
    }
    // Main User DTO
    public class UserDtoModels
    {
    
        public int Id { get; set; }                  // user id
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;  // optional, for create/edit
        public string? Image { get; set; }
        public decimal Salary { get; set; }
        public string Country { get; set; } = string.Empty;
        public string PhoneNumber { get; set; } = string.Empty;
        public int DepartmentId { get; set; }
        public string DepartmentDisplay { get; set; } = string.Empty; // frontend display
        public bool IsActive { get; set; } = true;
        public string Status => IsActive ? "ACTIVE" : "INACTIVE";  // computed
        public string Gender { get; set; } = string.Empty;
        public List<HobbyModel> Hobbies { get; set; } = new List<HobbyModel>(); // for frontend display
        public List<int> HobbyIds { get; set; } = new List<int>();       // for saving

        public DateTime DateOfBirth { get; set; }
        public int Age
        {
            get
            {
                var today = DateTime.Today;
                var age = today.Year - DateOfBirth.Year;
                if (DateOfBirth.Date > today.AddYears(-age)) age--;
                return age;
            }
        }
        public int? CreatedBy { get; set; }

        public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
        public string CreatedDateDisplay =>
    CreatedDate.ToString("dd-MM-yyyy HH:mm");
       // public string Image { get; set; } = string.Empty; // base64
        public List<UserFamilyDto> FamilyMembers { get; set; } = new List<UserFamilyDto>();
    }
    public class HobbyModel
    {
        public int? HobbyId { get; set; }
        public string? HobbyName { get; set; }
        public bool? IsChecked { get; set; }

    }
}

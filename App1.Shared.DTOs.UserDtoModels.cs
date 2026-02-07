public class UserDtoModels
{
    public int Id { get; set; }

    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;

    // Add this:
    public string FullName { get; set; } = string.Empty;

    // Other existing properties...
    public string UserName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public decimal Salary { get; set; }
    public string Country { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    public int DepartmentId { get; set; }
    public string DepartmentDisplay { get; set; } = string.Empty;
    public bool IsActive { get; set; }
    public string Gender { get; set; } = string.Empty;
    public DateTime? DateOfBirth { get; set; }
    public DateTime CreatedDate { get; set; }
    public string Image { get; set; } = string.Empty;

    public List<string> Hobbies { get; set; } = new List<string>();
    public List<FamilyMemberDto> FamilyMembers { get; set; } = new List<FamilyMemberDto>();
}

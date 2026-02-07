namespace App1.Shared.DTOs
{
    public class UserFamilyDto
    {
        public int UserFamilyId { get; set; }
        public int UserId { get; set; }

        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string Contact { get; set; } = string.Empty;
        public string Relation { get; set; } = string.Empty;
    }
}

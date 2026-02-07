namespace App1.Shared.DTOs
{
    public class DepartmentDto
    {
        public int Id { get; set; }
        public string Department { get; set; } = "";
        public string? Description { get; set; }
        public bool IsActive { get; set; } = true;

        public DateTime? CreateDate { get; set; } // ✅ REQUIRED
    }
}

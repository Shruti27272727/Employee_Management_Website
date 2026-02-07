using System;
using System.Collections.Generic;

namespace App1.Server.Models.entities;

public partial class Department
{
    public int Departmentsid { get; set; }

    public string DepartmentName { get; set; } = null!;

    public bool? IsActive { get; set; }

    public int? CreatedBy { get; set; }

    public DateTime? CreatedOn { get; set; }

    public int? EditedBy { get; set; }

    public DateTime? EditedOn { get; set; }
    public string? Description { get; set; }
    public virtual User? CreatedByNavigation { get; set; }

    public virtual User? EditedByNavigation { get; set; }

    public virtual ICollection<User> Users { get; } = new List<User>();
}

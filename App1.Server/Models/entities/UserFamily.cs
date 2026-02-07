using System;
using System.Collections.Generic;

namespace App1.Server.Models.entities;

public partial class UserFamily
{
    public int UserFamilyId { get; set; }

    public int UserId { get; set; }

    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public string Contact { get; set; } = null!;

    public string Relation { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}

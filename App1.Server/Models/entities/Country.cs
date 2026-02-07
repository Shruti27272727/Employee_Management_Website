using System;
using System.Collections.Generic;

namespace App1.Server.Models.entities;

public partial class Country
{
    public int CountryId { get; set; }

    public string CountryName { get; set; } = null!;

    public string CountryCode { get; set; } = null!;
}

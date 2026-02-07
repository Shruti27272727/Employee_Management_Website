using System;
using System.Collections.Generic;

namespace App1.Server.Models.entities;

public partial class Hobby
{
    public int HobbyId { get; set; }

    public string HobbyName { get; set; } = null!;

    public DateTime? CreatedOn { get; set; }

    public virtual ICollection<UserHobbiesBridge> UserHobbiesBridges { get; } = new List<UserHobbiesBridge>();
}

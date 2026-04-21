using System.Collections.Generic;

namespace StudentManagement.Application.Common.Interfaces
{
    public interface IJwtTokenGenerator
    {
        string GenerateToken(string userId, string userName, string role);
    }
}

using MediatR;
using System.ComponentModel.DataAnnotations;

namespace StudentManagement.Application.Auth.Commands
{
    public class RegisterUserCommand : IRequest<string>
    {
        [Required]
        public string Username { get; set; }

        [Required, EmailAddress]
        public string Email { get; set; }

        [Required, MinLength(6)]
        public string Password { get; set; }
    }

    public class LoginUserCommand : IRequest<string>
    {
        [Required, EmailAddress]
        public string Email { get; set; }

        [Required]
        public string Password { get; set; }
    }
}

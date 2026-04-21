using MediatR;
using System;

namespace StudentManagement.Application.Students.Commands
{
    public record UpdateStudentCommand(
        Guid Id,
        string Name, 
        string Email, 
        int Age,
        string Course) : IRequest<bool>;
}

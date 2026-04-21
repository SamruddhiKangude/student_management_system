using MediatR;
using System;

namespace StudentManagement.Application.Students.Commands
{
    public record CreateStudentCommand(
        string Name, 
        string Email, 
        int Age,
        string Course) : IRequest<Guid>;
}

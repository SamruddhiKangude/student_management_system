using MediatR;
using StudentManagement.Domain.Entities;
using StudentManagement.Application.Common.Interfaces;
using System.Threading;
using System.Threading.Tasks;
using System;

namespace StudentManagement.Application.Students.Handlers
{
    public class CreateStudentCommandHandler : IRequestHandler<Commands.CreateStudentCommand, Guid>
    {
        private readonly IAppDbContext _context;

        public CreateStudentCommandHandler(IAppDbContext context)
        {
            _context = context;
        }

        public async Task<Guid> Handle(Commands.CreateStudentCommand request, CancellationToken cancellationToken)
        {
            var student = new Student(
                request.Name, 
                request.Email, 
                request.Age, 
                request.Course, 
                "System");

            _context.Students.Add(student);
            await _context.SaveChangesAsync(cancellationToken);
            return student.Id;
        }
    }
}

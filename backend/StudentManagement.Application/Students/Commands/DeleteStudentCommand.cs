using MediatR;
using StudentManagement.Domain.Entities;
using StudentManagement.Application.Common.Interfaces;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace StudentManagement.Application.Students.Commands
{
    public record DeleteStudentCommand(Guid Id) : IRequest<bool>;

    public class DeleteStudentCommandHandler : IRequestHandler<DeleteStudentCommand, bool>
    {
        private readonly StudentManagement.Application.Common.Interfaces.IAppDbContext _context;

        public DeleteStudentCommandHandler(StudentManagement.Application.Common.Interfaces.IAppDbContext context)
        {
            _context = context;
        }

        public async Task<bool> Handle(DeleteStudentCommand request, CancellationToken cancellationToken)
        {
            var student = await _context.Students.FindAsync(new object[] { request.Id }, cancellationToken);
            if (student == null) return false;

            student.Delete("Admin"); // Hardcoded deletedBy for now
            await _context.SaveChangesAsync(cancellationToken);
            return true;
        }
    }
}

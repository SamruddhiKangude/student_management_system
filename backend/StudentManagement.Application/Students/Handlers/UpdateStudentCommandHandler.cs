using MediatR;
using StudentManagement.Application.Common.Interfaces;
using System.Threading;
using System.Threading.Tasks;

namespace StudentManagement.Application.Students.Handlers
{
    public class UpdateStudentCommandHandler : IRequestHandler<Commands.UpdateStudentCommand, bool>
    {
        private readonly IAppDbContext _context;
        public UpdateStudentCommandHandler(IAppDbContext context) { _context = context; }

        public async Task<bool> Handle(Commands.UpdateStudentCommand request, CancellationToken cancellationToken)
        {
            var student = await _context.Students.FindAsync(new object[] { request.Id }, cancellationToken);
            if (student == null) return false;

            student.Update(
                request.Name, 
                request.Email, 
                request.Age, 
                request.Course, 
                "System");

            await _context.SaveChangesAsync(cancellationToken);
            return true;
        }
    }
}

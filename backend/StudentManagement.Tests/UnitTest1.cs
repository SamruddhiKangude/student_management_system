using Moq;
using StudentManagement.Application.Students.Handlers;
using StudentManagement.Application.Students.Commands;
using StudentManagement.Application.Common.Interfaces;
using StudentManagement.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Xunit;

namespace StudentManagement.Tests
{
    public class StudentCommandHandlerTests
    {
        [Fact]
        public async Task Handle_CreateStudentCommand_ShouldAddStudentToDatabase()
        {
            // Arrange
            var options = new DbContextOptionsBuilder<Infrastructure.Persistence.AppDbContext>()
                .UseInMemoryDatabase(databaseName: "StudentTestDb")
                .Options;

            using (var context = new Infrastructure.Persistence.AppDbContext(options))
            {
                var handler = new CreateStudentCommandHandler(context);
                var command = new CreateStudentCommand("Test Student", "test@test.com", 20, "CS");

                // Act
                var result = await handler.Handle(command, CancellationToken.None);

                // Assert
                var student = await context.Students.FindAsync(result);
                Assert.NotNull(student);
                Assert.Equal("Test Student", student.Name);
                Assert.Equal("test@test.com", student.Email);
            }
        }
    }
}

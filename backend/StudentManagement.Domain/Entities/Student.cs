using System;

namespace StudentManagement.Domain.Entities
{
    public class Student
    {
        public Guid Id { get; private set; } = Guid.NewGuid();
        public string Name { get; private set; }
        public string Email { get; private set; }
        public int Age { get; private set; }
        public string Course { get; private set; }
        
        public bool IsDeleted { get; private set; } = false;
        public DateTime CreatedDate { get; private set; } = DateTime.UtcNow;
        public string CreatedBy { get; private set; }
        public DateTime? UpdatedDate { get; private set; }
        public string? UpdatedBy { get; private set; }

        private Student() { }

        public Student(string name, string email, int age, string course, string createdBy)
        {
            Name = name;
            Email = email;
            Age = age;
            Course = course;
            CreatedBy = createdBy;
        }

        public void Update(string name, string email, int age, string course, string updatedBy)
        {
            Name = name;
            Email = email;
            Age = age;
            Course = course;
            UpdatedDate = DateTime.UtcNow;
            UpdatedBy = updatedBy;
        }

        public void Delete(string deletedBy)
        {
            IsDeleted = true;
            UpdatedDate = DateTime.UtcNow;
            UpdatedBy = deletedBy;
        }
    }
}

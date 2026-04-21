using MediatR;
using Microsoft.EntityFrameworkCore;
using StudentManagement.Domain.Entities;
using StudentManagement.Application.Common.Interfaces;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace StudentManagement.Application.Students.Queries
{
    public record GetAllStudentsQuery(int PageNumber = 1, int PageSize = 10, string SearchTerm = "") : IRequest<PaginatedList<Student>>;

    public class PaginatedList<T>
    {
        public List<T> Items { get; }
        public int TotalCount { get; }

        public PaginatedList(List<T> items, int count)
        {
            Items = items;
            TotalCount = count;
        }
    }

    public class GetAllStudentsQueryHandler : IRequestHandler<GetAllStudentsQuery, PaginatedList<Student>>
    {
        private readonly IAppDbContext _context;

        public GetAllStudentsQueryHandler(IAppDbContext context)
        {
            _context = context;
        }

        public async Task<PaginatedList<Student>> Handle(GetAllStudentsQuery request, CancellationToken cancellationToken)
        {
            var query = _context.Students.AsQueryable();

            if (!string.IsNullOrWhiteSpace(request.SearchTerm))
            {
                query = query.Where(s => s.Name.Contains(request.SearchTerm) || 
                                         s.Course.Contains(request.SearchTerm));
            }

            var totalCount = await query.CountAsync(cancellationToken);
            
            var items = await query.OrderByDescending(s => s.CreatedDate)
                                   .Skip((request.PageNumber - 1) * request.PageSize)
                                   .Take(request.PageSize)
                                   .ToListAsync(cancellationToken);

            return new PaginatedList<Student>(items, totalCount);
        }
    }
}

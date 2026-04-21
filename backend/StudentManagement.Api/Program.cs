using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.IdentityModel.Tokens;
using StudentManagement.Application.Common.Interfaces;
using StudentManagement.Infrastructure.Auth;
using StudentManagement.Infrastructure.Persistence;
using System.Text;
using Serilog;

// Configure Serilog
Log.Logger = new LoggerConfiguration()
    .MinimumLevel.Information()
    .WriteTo.Console()
    .WriteTo.File("Logs/log-.txt", rollingInterval: RollingInterval.Day)
    .CreateLogger();

var builder = WebApplication.CreateBuilder(args);

// Use Serilog for application logging
builder.Host.UseSerilog();

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddScoped<IAppDbContext>(provider => provider.GetRequiredService<AppDbContext>());

builder.Services.AddScoped<IJwtTokenGenerator, JwtTokenGenerator>();

builder.Services.AddMediatR(cfg => { cfg.RegisterServicesFromAssembly(typeof(StudentManagement.Application.Auth.Commands.LoginUserCommand).Assembly); });

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(options => {
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = "StudentManagementApi",
        ValidAudience = "StudentManagementClient",
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes("your_super_secret_jwt_key_that_is_very_long_for_security"))
    };
});

builder.Services.AddCors(options => {
    options.AddPolicy("AllowFrontend", policy => policy
        .SetIsOriginAllowed(origin => true) // Allow all origins in dev
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials());
});

builder.Services.AddControllers()
    .AddJsonOptions(options => {
        options.JsonSerializerOptions.PropertyNamingPolicy = System.Text.Json.JsonNamingPolicy.CamelCase;
    });
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Data Seeding / Role Fix for Admin
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    var adminUsers = await context.Users.Where(u => u.Email.ToLower().Contains("admin") && u.Role != "Admin").ToListAsync();
    if (adminUsers.Any())
    {
        foreach (var user in adminUsers)
        {
            // We use reflection or a hack since Role setter is private, 
            // or we just use raw SQL for speed.
            await context.Database.ExecuteSqlRawAsync($"UPDATE Users SET Role = 'Admin' WHERE Id = '{user.Id}'");
        }
    }
}

// Enable Serilog Request Logging
app.UseSerilogRequestLogging();

app.UseMiddleware<StudentManagement.Api.Middleware.ExceptionMiddleware>();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowFrontend");
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();

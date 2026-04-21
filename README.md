# Student Management System

Full-stack Student Management System with ASP.NET Core Web API backend, React frontend, and EF Core.

## Features
- Student CRUD (Create, Read, Update, Delete)
- JWT authentication
- Global exception handling middleware
- Serilog logging
- Swagger API docs
- Clean architecture (API, Application, Domain, Infrastructure)

## Tech Stack
- Backend: ASP.NET Core (.NET 10), EF Core
- Frontend: React + Vite
- Database: SQL Server (default) or MySQL (optional)

## Prerequisites
- .NET 10 SDK
- Node.js + npm
- SQL Server LocalDB or SQL Server Express

Version checks:
```bash
dotnet --version
node --version
npm --version
```

## Backend + Database (SQL Server)

1) Ensure SQL Server is running
- LocalDB or SQL Server Express is fine.

2) Set the connection string
Edit [backend/StudentManagement.Api/appsettings.json](backend/StudentManagement.Api/appsettings.json):
```
Server=localhost;Database=StudentManagementDB;Trusted_Connection=True;TrustServerCertificate=True;
```
If you use LocalDB, update it to:
```
Server=(localdb)\MSSQLLocalDB;Database=StudentManagementDB;Trusted_Connection=True;TrustServerCertificate=True;
```

3) Install EF tools (once)
```bash
dotnet tool install --global dotnet-ef
```

4) Apply migrations
```bash
cd backend/StudentManagement.Api
dotnet ef database update --project ..\StudentManagement.Infrastructure --startup-project .
```

## Optional: MySQL

MySQL is not supported with .NET 10 in this repo right now. If you want MySQL:
1) Downgrade to net9.0 and EF Core 9.
2) Use Pomelo 9.
3) Switch provider to `UseMySql` in [backend/StudentManagement.Api/Program.cs](backend/StudentManagement.Api/Program.cs).
4) Set MySQL connection string in [backend/StudentManagement.Api/appsettings.json](backend/StudentManagement.Api/appsettings.json).
5) Recreate migrations for MySQL.

## Run Backend
```bash
cd backend/StudentManagement.Api
dotnet restore
dotnet run
```
Swagger: http://localhost:5141/swagger

## Run Frontend
```bash
cd app
npm install
npm run dev
```
UI: http://localhost:5173

## Usage
1. Register a user in the UI.
2. Login to get a JWT token.
3. Use the dashboard to manage students.

## Troubleshooting
- **404 at http://localhost:5141/**: open http://localhost:5141/swagger instead.
- **Database errors at startup**: verify the connection string in [backend/StudentManagement.Api/appsettings.json](backend/StudentManagement.Api/appsettings.json) and re-run migrations.
- **Login works but role is not Admin**: the app upgrades any user with `admin` in email at startup; restart the API.

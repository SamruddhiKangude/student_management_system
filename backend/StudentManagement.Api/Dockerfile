# Use SDK image to build the app
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Copy csproj files and restore
COPY ["StudentManagement.Api/StudentManagement.Api.csproj", "StudentManagement.Api/"]
COPY ["StudentManagement.Application/StudentManagement.Application.csproj", "StudentManagement.Application/"]
COPY ["StudentManagement.Domain/StudentManagement.Domain.csproj", "StudentManagement.Domain/"]
COPY ["StudentManagement.Infrastructure/StudentManagement.Infrastructure.csproj", "StudentManagement.Infrastructure/"]

RUN dotnet restore "StudentManagement.Api/StudentManagement.Api.csproj"

# Copy the rest of the code
COPY . .
WORKDIR "/src/StudentManagement.Api"
RUN dotnet build "StudentManagement.Api.csproj" -c Release -o /app/build

# Publish the app
FROM build AS publish
RUN dotnet publish "StudentManagement.Api.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Use runtime image
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "StudentManagement.Api.dll"]

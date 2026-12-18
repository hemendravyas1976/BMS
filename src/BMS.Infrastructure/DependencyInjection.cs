using BMS.Application.Interfaces;
using BMS.Infrastructure.Persistence;
using BMS.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace BMS.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("BMSConnection")
            ?? throw new InvalidOperationException("Connection string 'BMSConnection' was not found.");

        services.AddDbContext<BMSDbContext>(options => options.UseSqlServer(connectionString));
        services.AddScoped<ICustomerRepository, CustomerRepository>();
        return services;
    }
}

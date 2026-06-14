using HarimanForge.Application.Contracts;
using HarimanForge.Domain.Entities;
using HarimanForge.Infrastructure.Interceptors;
using HarimanForge.Infrastructure.Persistence;
using HarimanForge.Infrastructure.Services;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace HarimanForge.Infrastructure.Extensions;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddScoped<AuditSaveChangesInterceptor>();
        services.AddDbContext<HarimanForgeDbContext>((provider, options) =>
            options.UseSqlServer(configuration.GetConnectionString("DefaultConnection"))
                .AddInterceptors(provider.GetRequiredService<AuditSaveChangesInterceptor>()));

        services.AddIdentity<ApplicationUser, Role>()
            .AddEntityFrameworkStores<HarimanForgeDbContext>()
            .AddDefaultTokenProviders();

        services.AddScoped<INumberSeriesService, NumberSeriesService>();
        services.AddScoped<IActivityLogService, ActivityLogService>();

        services.AddStackExchangeRedisCache(options =>
        {
            options.Configuration = configuration.GetConnectionString("Redis");
            options.InstanceName = "HarimanForge:";
        });

        return services;
    }
}

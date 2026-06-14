using HarimanForge.Domain.Entities;
using HarimanForge.Infrastructure.Persistence;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace HarimanForge.Api.Extensions;

public static class FoundationSeedExtensions
{
    public static async Task SeedFoundationAsync(this WebApplication app)
    {
        using var scope = app.Services.CreateScope();
        var dbContext = scope.ServiceProvider.GetRequiredService<HarimanForgeDbContext>();
        var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
        var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<Role>>();
        var configuration = scope.ServiceProvider.GetRequiredService<IConfiguration>();

        var company = await dbContext.Companies.IgnoreQueryFilters().FirstOrDefaultAsync(x => x.Code == "HF");
        if (company is null)
        {
            company = new Company { Name = "Hariman Forge", Code = "HF" };
            dbContext.Companies.Add(company);
            await dbContext.SaveChangesAsync();
        }

        var branch = await dbContext.Branches.IgnoreQueryFilters().FirstOrDefaultAsync(x => x.CompanyId == company.Id && x.Code == "MAIN");
        if (branch is null)
        {
            branch = new Branch { CompanyId = company.Id, Name = "Main Branch", Code = "MAIN" };
            dbContext.Branches.Add(branch);
            await dbContext.SaveChangesAsync();
        }

        var role = await roleManager.FindByNameAsync("Administrator");
        if (role is null)
        {
            role = new Role { Name = "Administrator", Description = "Foundation administrator" };
            await roleManager.CreateAsync(role);
        }

        var permission = await dbContext.Permissions.FirstOrDefaultAsync(x => x.Code == "foundation.read");
        if (permission is null)
        {
            permission = new Permission { Name = "Foundation Read", Code = "foundation.read", Description = "Read foundation dashboard data" };
            dbContext.Permissions.Add(permission);
            await dbContext.SaveChangesAsync();
        }

        if (!await dbContext.RolePermissions.AnyAsync(x => x.RoleId == role.Id && x.PermissionId == permission.Id))
        {
            dbContext.RolePermissions.Add(new RolePermission { RoleId = role.Id, PermissionId = permission.Id });
            await dbContext.SaveChangesAsync();
        }

        var email = configuration["SeedAdmin:Email"] ?? "admin@harimanforge.local";
        var password = configuration["SeedAdmin:Password"] ?? "HarimanForge!2026";
        var admin = await userManager.FindByEmailAsync(email);
        if (admin is null)
        {
            admin = new ApplicationUser
            {
                UserName = email,
                Email = email,
                EmailConfirmed = true,
                FullName = "Foundation Administrator",
                CompanyId = company.Id,
                BranchId = branch.Id
            };
            await userManager.CreateAsync(admin, password);
        }

        if (!await userManager.IsInRoleAsync(admin, "Administrator"))
        {
            await userManager.AddToRoleAsync(admin, "Administrator");
        }
    }
}

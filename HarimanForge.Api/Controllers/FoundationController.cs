using HarimanForge.Api.Middleware;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HarimanForge.Api.Controllers;

[ApiController]
[Route("api/foundation")]
[Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
public sealed class FoundationController : ControllerBase
{
    [HttpGet("access-check")]
    [Authorize(Policy = "Permission.Foundation.Read")]
    [RequirePermission("foundation.read")]
    public IActionResult AccessCheck()
    {
        return Ok(new { status = "RBAC policy verified" });
    }
}

namespace HarimanForge.Api.Jobs;

public sealed class FoundationTestJob
{
    private readonly ILogger<FoundationTestJob> _logger;

    public FoundationTestJob(ILogger<FoundationTestJob> logger)
    {
        _logger = logger;
    }

    public Task RunAsync()
    {
        _logger.LogInformation("Hariman Forge foundation recurring job executed at {Time}", DateTimeOffset.UtcNow);
        return Task.CompletedTask;
    }
}

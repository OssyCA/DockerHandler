using DockerController.Core.Abstractions;
using Microsoft.AspNetCore.SignalR;

namespace DockerController.Api.Hubs
{
    public sealed class MetricsHub(IContainerService containerService): Hub
    {
        public async Task GetContainerStats(string containerNameOrId, CancellationToken cancellationToken)
        {
            var stats = await containerService.GetStatsAsync(containerNameOrId, cancellationToken);

            await Clients.Caller.SendAsync("ReceiveContainerStats", new { ContainerId = containerNameOrId, Stats = stats }, cancellationToken);
        }
    }
}

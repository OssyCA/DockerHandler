using DockerController.Core.Abstractions;
using Microsoft.AspNetCore.SignalR;
using System.Runtime.CompilerServices;

namespace DockerController.Api.Hubs
{
    public sealed class MetricsHub(IContainerService containerService): Hub
    {
        public async IAsyncEnumerable<ContainerStats> StreamContainerStats(string containerNameOrId,
            [EnumeratorCancellation] CancellationToken cancellationToken)
        {
            while (!cancellationToken.IsCancellationRequested)
            {
                var result = await containerService.GetStatsAsync(containerNameOrId, cancellationToken);

                if (!result.TryGetValue(out var stats))
                    throw new HubException(result.Message);

                yield return stats;

                await Task.Delay(TimeSpan.FromSeconds(2), cancellationToken);
            }
        }

        public async IAsyncEnumerable<IReadOnlyList<ContainerStatsSummary>> StreamManagedContainerStats(
            [EnumeratorCancellation] CancellationToken cancellationToken)
        {
            while (!cancellationToken.IsCancellationRequested)
            {
                yield return await containerService.ListManagedStatsAsync(cancellationToken);

                await Task.Delay(TimeSpan.FromSeconds(2), cancellationToken);
            }
        }
    }
}

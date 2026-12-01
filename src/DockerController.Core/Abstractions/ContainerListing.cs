using DockerController.Core.Models;
using DockerController.Core.Security;

namespace DockerController.Core.Abstractions;

public sealed record ContainerListing(ContainerSummary Summary, ContainerAccessSubject Subject);

public sealed record ContainerInspection(ContainerDetails Details, ContainerAccessSubject Subject);

public sealed record ContainerStats(double CpuPercent, ulong MemoryUsageBytes, ulong MemoryLimitBytes);

public sealed record ContainerStatsSummary(string Id, string Name, ContainerStats Stats);

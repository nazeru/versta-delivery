namespace VerstaDelivery.Api.Services;

public interface IOrderNumberGenerator
{
    Task<string> GenerateAsync(CancellationToken cancellationToken);
}

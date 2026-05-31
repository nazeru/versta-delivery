using VerstaDelivery.Api.Contracts.Orders;

namespace VerstaDelivery.Api.Services;

public interface IOrderService
{
    Task<CreateOrderResponse> CreateAsync(CreateOrderRequest request, CancellationToken cancellationToken);

    Task<IReadOnlyCollection<OrderListItemResponse>> GetAllAsync(CancellationToken cancellationToken);

    Task<OrderDetailsResponse?> GetByIdAsync(long id, CancellationToken cancellationToken);
}

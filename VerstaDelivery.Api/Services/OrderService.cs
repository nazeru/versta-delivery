using Microsoft.EntityFrameworkCore;
using VerstaDelivery.Api.Contracts.Orders;
using VerstaDelivery.Api.Data;
using VerstaDelivery.Api.Models;

namespace VerstaDelivery.Api.Services;

public sealed class OrderService : IOrderService
{
    private readonly AppDbContext _dbContext;
    private readonly IOrderNumberGenerator _orderNumberGenerator;

    public OrderService(
        AppDbContext dbContext,
        IOrderNumberGenerator orderNumberGenerator)
    {
        _dbContext = dbContext;
        _orderNumberGenerator = orderNumberGenerator;
    }

    public async Task<CreateOrderResponse> CreateAsync(
        CreateOrderRequest request,
        CancellationToken cancellationToken)
    {
        var order = new Order
        {
            OrderNumber = await _orderNumberGenerator.GenerateAsync(cancellationToken),
            SenderCity = request.SenderCity.Trim(),
            SenderAddress = request.SenderAddress.Trim(),
            RecipientCity = request.RecipientCity.Trim(),
            RecipientAddress = request.RecipientAddress.Trim(),
            CargoWeightKg = request.CargoWeightKg,
            PickupDate = request.PickupDate,
            CreatedAt = DateTime.UtcNow
        };

        _dbContext.Orders.Add(order);
        await _dbContext.SaveChangesAsync(cancellationToken);

        return new CreateOrderResponse(order.Id, order.OrderNumber);
    }

    public async Task<IReadOnlyCollection<OrderListItemResponse>> GetAllAsync(CancellationToken cancellationToken)
    {
        return await _dbContext.Orders
            .AsNoTracking()
            .OrderByDescending(order => order.CreatedAt)
            .Select(order => new OrderListItemResponse(
                order.Id,
                order.OrderNumber,
                order.SenderCity,
                order.SenderAddress,
                order.RecipientCity,
                order.RecipientAddress,
                order.CargoWeightKg,
                order.PickupDate,
                order.CreatedAt))
            .ToListAsync(cancellationToken);
    }

    public async Task<OrderDetailsResponse?> GetByIdAsync(long id, CancellationToken cancellationToken)
    {
        return await _dbContext.Orders
            .AsNoTracking()
            .Where(order => order.Id == id)
            .Select(order => new OrderDetailsResponse(
                order.Id,
                order.OrderNumber,
                order.SenderCity,
                order.SenderAddress,
                order.RecipientCity,
                order.RecipientAddress,
                order.CargoWeightKg,
                order.PickupDate,
                order.CreatedAt))
            .SingleOrDefaultAsync(cancellationToken);
    }
}

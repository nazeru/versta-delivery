namespace VerstaDelivery.Api.Contracts.Orders;

public sealed record OrderDetailsResponse(
    long Id,
    string OrderNumber,
    string SenderCity,
    string SenderAddress,
    string RecipientCity,
    string RecipientAddress,
    decimal CargoWeightKg,
    DateOnly PickupDate,
    DateTime CreatedAt);

using System.ComponentModel.DataAnnotations;

namespace VerstaDelivery.Api.Contracts.Orders;

public sealed class CreateOrderRequest : IValidatableObject
{
    [Required]
    [StringLength(100)]
    public string SenderCity { get; init; } = string.Empty;

    [Required]
    [StringLength(300)]
    public string SenderAddress { get; init; } = string.Empty;

    [Required]
    [StringLength(100)]
    public string RecipientCity { get; init; } = string.Empty;

    [Required]
    [StringLength(300)]
    public string RecipientAddress { get; init; } = string.Empty;

    public decimal CargoWeightKg { get; init; }

    public DateOnly PickupDate { get; init; }

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        if (string.IsNullOrWhiteSpace(SenderCity))
        {
            yield return RequiredText(nameof(SenderCity));
        }

        if (string.IsNullOrWhiteSpace(SenderAddress))
        {
            yield return RequiredText(nameof(SenderAddress));
        }

        if (string.IsNullOrWhiteSpace(RecipientCity))
        {
            yield return RequiredText(nameof(RecipientCity));
        }

        if (string.IsNullOrWhiteSpace(RecipientAddress))
        {
            yield return RequiredText(nameof(RecipientAddress));
        }

        if (CargoWeightKg <= 0)
        {
            yield return new ValidationResult(
                "Cargo weight must be greater than zero.",
                [nameof(CargoWeightKg)]);
        }

        if (PickupDate == default)
        {
            yield return new ValidationResult(
                "Pickup date is required.",
                [nameof(PickupDate)]);
        }
    }

    private static ValidationResult RequiredText(string memberName)
    {
        return new ValidationResult(
            "Value is required.",
            [memberName]);
    }
}

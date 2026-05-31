using System.Data;
using Microsoft.EntityFrameworkCore;
using VerstaDelivery.Api.Data;

namespace VerstaDelivery.Api.Services;

public sealed class OrderNumberGenerator : IOrderNumberGenerator
{
    private readonly AppDbContext _dbContext;

    public OrderNumberGenerator(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<string> GenerateAsync(CancellationToken cancellationToken)
    {
        var connection = _dbContext.Database.GetDbConnection();

        if (connection.State != ConnectionState.Open)
        {
            await connection.OpenAsync(cancellationToken);
        }

        await using var command = connection.CreateCommand();
        command.CommandText = "select nextval('order_number_seq')";

        var value = await command.ExecuteScalarAsync(cancellationToken);
        var sequenceValue = Convert.ToInt64(value);

        return $"VD-{sequenceValue:D6}";
    }
}

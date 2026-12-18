namespace BMS.Application.DTOs.Customers;

public sealed record CustomerDto(
    int Id,
    string Name,
    string Email,
    string? Phone,
    string? CompanyName,
    string? Address,
    bool IsActive,
    DateTime CreatedAtUtc,
    DateTime? UpdatedAtUtc);

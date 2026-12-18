using System.ComponentModel.DataAnnotations;

namespace BMS.Application.DTOs.Customers;

public sealed class UpdateCustomerRequest
{
    [Required, StringLength(150, MinimumLength = 2)]
    public string Name { get; init; } = string.Empty;

    [Required, EmailAddress, StringLength(256)]
    public string Email { get; init; } = string.Empty;

    [StringLength(30)]
    public string? Phone { get; init; }

    [StringLength(150)]
    public string? CompanyName { get; init; }

    [StringLength(500)]
    public string? Address { get; init; }

    public bool IsActive { get; init; } = true;
}

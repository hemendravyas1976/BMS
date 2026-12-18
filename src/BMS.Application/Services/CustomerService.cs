using BMS.Application.DTOs.Customers;
using BMS.Application.Interfaces;
using BMS.Domain.Entities;

namespace BMS.Application.Services;

public sealed class CustomerService(ICustomerRepository repository) : ICustomerService
{
    public async Task<IReadOnlyList<CustomerDto>> GetAllAsync(string? search, CancellationToken cancellationToken)
    {
        var customers = await repository.GetAllAsync(search, cancellationToken);
        return customers.Select(ToDto).ToList();
    }

    public async Task<CustomerDto?> GetByIdAsync(int id, CancellationToken cancellationToken)
    {
        var customer = await repository.GetByIdAsync(id, cancellationToken);
        return customer is null ? null : ToDto(customer);
    }

    public async Task<CustomerDto> CreateAsync(CreateCustomerRequest request, CancellationToken cancellationToken)
    {
        var email = request.Email.Trim();
        if (await repository.EmailExistsAsync(email, null, cancellationToken))
            throw new InvalidOperationException("A customer with this email address already exists.");

        var customer = new Customer
        {
            Name = request.Name.Trim(),
            Email = email,
            Phone = Clean(request.Phone),
            CompanyName = Clean(request.CompanyName),
            Address = Clean(request.Address),
            IsActive = request.IsActive,
            CreatedAtUtc = DateTime.UtcNow
        };

        await repository.AddAsync(customer, cancellationToken);
        await repository.SaveChangesAsync(cancellationToken);
        return ToDto(customer);
    }

    public async Task<CustomerDto?> UpdateAsync(int id, UpdateCustomerRequest request, CancellationToken cancellationToken)
    {
        var customer = await repository.GetByIdAsync(id, cancellationToken);
        if (customer is null) return null;

        var email = request.Email.Trim();
        if (await repository.EmailExistsAsync(email, id, cancellationToken))
            throw new InvalidOperationException("A customer with this email address already exists.");

        customer.Name = request.Name.Trim();
        customer.Email = email;
        customer.Phone = Clean(request.Phone);
        customer.CompanyName = Clean(request.CompanyName);
        customer.Address = Clean(request.Address);
        customer.IsActive = request.IsActive;
        customer.UpdatedAtUtc = DateTime.UtcNow;

        await repository.SaveChangesAsync(cancellationToken);
        return ToDto(customer);
    }

    public async Task<bool> UpdateStatusAsync(int id, bool isActive, CancellationToken cancellationToken)
    {
        var customer = await repository.GetByIdAsync(id, cancellationToken);
        if (customer is null) return false;

        customer.IsActive = isActive;
        customer.UpdatedAtUtc = DateTime.UtcNow;
        await repository.SaveChangesAsync(cancellationToken);
        return true;
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken)
    {
        var customer = await repository.GetByIdAsync(id, cancellationToken);
        if (customer is null) return false;

        await repository.DeleteAsync(customer, cancellationToken);
        await repository.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static string? Clean(string? value) =>
        string.IsNullOrWhiteSpace(value) ? null : value.Trim();

    private static CustomerDto ToDto(Customer customer) =>
        new(customer.Id, customer.Name, customer.Email, customer.Phone,
            customer.CompanyName, customer.Address, customer.IsActive,
            customer.CreatedAtUtc, customer.UpdatedAtUtc);
}

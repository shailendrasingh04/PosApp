using CustomerAPI.DTOs;
using CustomerAPI.Models;

namespace CustomerAPI.Services;

public interface ICustomerService
{
    Task<PagedResult<CustomerDto>> GetAllAsync(int pageNumber, int pageSize, string? searchTerm = null);
    Task<CustomerDto?> GetByIdAsync(int id);
    Task<CustomerDto> CreateAsync(CreateCustomerDto dto);
    Task<CustomerDto?> UpdateAsync(int id, UpdateCustomerDto dto);
    Task<bool> DeleteAsync(int id);
    Task<byte[]> ExportToCsvAsync();
}

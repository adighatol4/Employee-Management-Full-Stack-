using EmployeeManagementAPI.Models;

namespace EmployeeManagementAPI.Services
{
    public interface IAuthService
    {
        Task<LoginResponse?> LoginAsync(LoginRequest request);
        Task<User?> SignupAsync(SignupRequest request);
        Task<User?> GetUserByEmailAsync(string email);
    }
}
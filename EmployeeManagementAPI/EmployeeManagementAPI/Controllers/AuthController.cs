using Microsoft.AspNetCore.Mvc;
using EmployeeManagementAPI.Models;
using EmployeeManagementAPI.Services;

namespace EmployeeManagementAPI.Controllers
{
    [Route("api/auth")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        // POST: api/auth/signup
        [HttpPost("signup")]
        public async Task<IActionResult> Signup([FromBody] SignupRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            // Check if email already exists
            var existingUser = await _authService.GetUserByEmailAsync(request.Email);
            if (existingUser != null)
                return BadRequest(new { message = "Email already registered" });

            // Validate role
            if (request.Role != "Admin" && request.Role != "SubAdmin")
                return BadRequest(new { message = "Role must be Admin or SubAdmin" });

            // Validate designation
            var validDesignations = new[] { "Associate", "Software Engineer", "Manager" };
            if (!validDesignations.Contains(request.Designation))
                return BadRequest(new { message = "Invalid designation" });

            var user = await _authService.SignupAsync(request);

            if (user == null)
                return BadRequest(new { message = "Signup failed" });

            return Ok(new
            {
                message = "User registered successfully",
                userId = user.Id,
                email = user.Email,
                role = user.Role
            });
        }

        // POST: api/auth/login
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var response = await _authService.LoginAsync(request);

            if (response == null)
                return Unauthorized(new { message = "Invalid email or password" });

            return Ok(response);
        }
    }
}
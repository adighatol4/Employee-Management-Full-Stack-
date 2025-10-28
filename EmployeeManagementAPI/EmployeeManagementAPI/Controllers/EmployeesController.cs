using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using EmployeeManagementAPI.Models;
using EmployeeManagementAPI.Services;
using System.Security.Claims;

namespace EmployeeManagementAPI.Controllers
{
    [Route("api/employees")]
    [ApiController]
    [Authorize] // All ffb b endpoints require authentication
    public class EmployeesController : ControllerBase
    {
        private readonly IEmployeeService _employeeService;

        public EmployeesController(IEmployeeService employeeService)
        {
            _employeeService = employeeService;
        }

        // GET: api/employees
        [HttpGet]
        public async Task<IActionResult> GetAllEmployees()
        {
            var employees = await _employeeService.GetAllEmployeesAsync();
            return Ok(employees);
        }

        // GET: api/employees/search?term=john
        [HttpGet("search")]
        public async Task<IActionResult> SearchEmployees([FromQuery] string term)
        {
            var employees = await _employeeService.SearchEmployeesAsync(term);
            return Ok(employees);
        }

        // GET: api/employees/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetEmployeeById(int id)
        {
            var employee = await _employeeService.GetEmployeeByIdAsync(id);

            if (employee == null)
                return NotFound(new { message = "Employee not found" });

            return Ok(employee);
        }

        // POST: api/employees
        [HttpPost]
        [Authorize(Roles = "Admin")] // Only Admin can add
        public async Task<IActionResult> AddEmployee([FromBody] Employee employee)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            // Validate designation
            var validDesignations = new[] { "Associate", "Software Engineer", "Manager" };
            if (!validDesignations.Contains(employee.Designation))
                return BadRequest(new { message = "Invalid designation. Must be: Associate, Software Engineer, or Manager" });

            // Validate status
            var validStatuses = new[] { "Active", "Inactive" };
            if (!validStatuses.Contains(employee.Status))
                return BadRequest(new { message = "Invalid status. Must be: Active or Inactive" });

            var newEmployee = await _employeeService.AddEmployeeAsync(employee);

            return CreatedAtAction(
                nameof(GetEmployeeById),
                new { id = newEmployee.Id },
                newEmployee
            );
        }

        // PUT: api/employees/{id}
        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")] 
        public async Task<IActionResult> UpdateEmployee(int id, [FromBody] Employee employee)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            // Validate 
            var validDesignations = new[] { "Associate", "Software Engineer", "Manager" };
            if (!validDesignations.Contains(employee.Designation))
                return BadRequest(new { message = "Invalid designation" });

            // Validate status
            var validStatuses = new[] { "Active", "Inactive" };
            if (!validStatuses.Contains(employee.Status))
                return BadRequest(new { message = "Invalid status" });

            var updatedEmployee = await _employeeService.UpdateEmployeeAsync(id, employee);

            if (updatedEmployee == null)
                return NotFound(new { message = "Employee not found" });

            return Ok(updatedEmployee);
        }

        // DELETE: api/employees/{id}
        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")] 
        public async Task<IActionResult> DeleteEmployee(int id)
        {
            var result = await _employeeService.DeleteEmployeeAsync(id);

            if (!result)
                return NotFound(new { message = "Employee not found" });

            return Ok(new { message = "Employee deleted successfully" });
        }

        // GET: api/employees/profile (thiss is for get the   current users info)
        [HttpGet("profile")]
        public IActionResult GetProfile()
        {
            var userEmail = User.FindFirst(ClaimTypes.Email)?.Value;
            var userName = User.FindFirst(ClaimTypes.Name)?.Value;
            var userRole = User.FindFirst(ClaimTypes.Role)?.Value;
            var userId = User.FindFirst("UserId")?.Value;

            return Ok(new
            {
                userId = userId,
                email = userEmail,
                fullName = userName,
                role = userRole
            });
        }
    }
}
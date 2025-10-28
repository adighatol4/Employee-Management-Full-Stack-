namespace EmployeeManagementAPI.Models
{
    public class User
    {
        public int Id { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string PhoneNumber { get; set; } = string.Empty;
        public string Designation { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;
        public DateTime DateOfJoining { get; set; }
        public string Status { get; set; } = "Active"; // Active, Inactive
        public string Role { get; set; } = string.Empty; // Admin, SubAdmin
        public decimal Salary { get; set; }
        public string Department { get; set; } = string.Empty;
        public string PasswordHash { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}
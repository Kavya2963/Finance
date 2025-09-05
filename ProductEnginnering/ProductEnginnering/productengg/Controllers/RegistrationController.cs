using Microsoft.AspNetCore.Mvc;
using ProductEngg.Data;
using ProductEngg.Models; // ✅ Add this

namespace ProductEngg.Controllers {
    [ApiController]
    [Route("api/[controller]")]
    public class RegistrationController : ControllerBase {
        private readonly ApplicationDbContext _context;

        public RegistrationController(ApplicationDbContext context) {
            _context = context;
        }

        [HttpPost("customer")]
        public async Task<IActionResult> RegisterCustomer([FromBody] Customer customer) {
            _context.Customers.Add(customer);
            await _context.SaveChangesAsync();
            return Ok("Customer registered.");
        }

        [HttpPost("approve")]
        public async Task<IActionResult> ApproveApplication(int applicationId, int emiCardTypeId) {
            var application = await _context.EMIApplications.FindAsync(applicationId);
            if (application == null) return NotFound("Application not found.");

            application.IsApproved = true;
            application.EMICardTypeId = emiCardTypeId;
            application.ApprovedOn = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return Ok("Application approved.");
        }
    }
}

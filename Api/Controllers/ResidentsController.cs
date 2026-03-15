using jerusalem_muni.Models; 
using jerusalem_muni.Services; 
using Microsoft.AspNetCore.Mvc; 
namespace jerusalem_muni.Controllers 
{ 
    [ApiController] 
    [Route("[controller]")] 
    public class ResidentsController : ControllerBase 
    { 
        private readonly IService _service; 
        
        public ResidentsController(IService service) 
        {
            _service = service; 
        } 
        
        [HttpGet] public List<Resident>? Get()=>_service.GetResidents(); 
        
        [HttpGet("{id}")] 
        public Resident? Get(int id) => _service.GetResident(id); 
        
        [HttpPost("{id}/payments")] 
        public Resident AddPayment(Payment payment)=>_service.AddPayment(payment); 
    } 
} 

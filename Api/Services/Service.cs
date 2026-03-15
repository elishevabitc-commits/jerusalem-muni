
using jerusalem_muni.Models; 
using jerusalem_muni.Repositories; 
namespace jerusalem_muni.Services 
{ 
    public class Service(IRepository repository) : IService 
    { 
        private readonly IRepository _repository = repository; 
        public Resident AddPayment(Payment payment)=>_repository.AddPayment(payment); 
        public Resident? GetResident(int id)=>_repository.GetResident(id); 
        public List<Resident>? GetResidents()=>_repository.GetResidents(); 
    } 
} 
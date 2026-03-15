using jerusalem_muni.Models; 
namespace jerusalem_muni.Repositories 
{ 
    public interface IRepository 
    { 
        List<Resident>? GetResidents(); 
        Resident? GetResident(int id); 
        Resident AddPayment(Payment payment); 
    } 
} 
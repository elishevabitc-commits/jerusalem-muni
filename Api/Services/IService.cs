using jerusalem_muni.Models; 
namespace jerusalem_muni.Services 
{ 
    public interface IService 
    { 
        List<Resident>? GetResidents(); 
        Resident? GetResident(int id); 
        Resident AddPayment(Payment payment); 
    } 
}

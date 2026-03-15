using jerusalem_muni.Models; 
using System.Text; 
using System.Text.Json; 
namespace jerusalem_muni.Repositories 
{ 
    public class Repository : IRepository 
    { 
        private const string FilePath = "DATA/db.json"; 
    
        public Resident? AddPayment(Payment payment) 
        { 
            var residents = GetResidents(); 
            var resident = residents?.Find((r) => r.id == payment.residentId); 
            if (residents is null) 
            { 
                payment.id = 1; 
            } 
            else 
            { 
                payment.id = residents.SelectMany(r => r.payments).Count() > 0 ? residents.SelectMany(r => r.payments).Max(p => p.id) + 1 : 1; 
            } 
            resident?.payments?.Add(payment); 
            if (residents is not null) 
            WriteToJsonFile(residents); return resident; 
        } 
         
        public Resident? GetResident(int id) 
        { 
            return ReadResidentsFromJsonFile()?.Find((r) => r.id == id); 
        } 
        
        public List<Resident>? GetResidents() 
        { 
            return ReadResidentsFromJsonFile(); 
        } 
        
        private static List<Resident>? ReadResidentsFromJsonFile() 
        { 
            if (!File.Exists(FilePath)) 
            { 
                return new List<Resident>(); 
            } 
            
            string json = File.ReadAllText(FilePath,Encoding.UTF8); 
            return JsonSerializer.Deserialize<List<Resident>>(json); 
        } 
        
        private static void WriteToJsonFile(List<Resident> items) 
        { 
            string json = JsonSerializer.Serialize(items, new JsonSerializerOptions { WriteIndented = true }); 
            File.WriteAllText(FilePath, json); 
        } 
    } 
} 
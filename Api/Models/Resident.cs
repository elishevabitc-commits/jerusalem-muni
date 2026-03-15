
namespace jerusalem_muni.Models 
{ 
    public class Resident 
    { 
        public int id { get; set; } 
        public string? name { get; set; } 
        public List<Payment>? payments { get; set; } 
    } 
}
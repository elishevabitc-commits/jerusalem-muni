namespace jerusalem_muni.Models 
{ 
 public class Payment 
    { 
        public int id { get; set; } 
        public int residentId { get; set; } 
        public string? type { get; set; } 
        public decimal amount { get; set; } 
        public DateTime date { get; set; } 
    } 
} 
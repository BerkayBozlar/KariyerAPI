namespace KariyerTakipAPI.Models
{
    public class ApplicationRecord
    {
        public int Id { get; set; }
        public string CompanyName { get; set; }
        public string Role { get; set; }
        public string Platform { get; set; }
        public string Status { get; set; }

        // --- YENİ EKLENEN ALANLAR ---
        // Soru işareti (?) bu alanların boş (isteğe bağlı) bırakılabileceğini gösterir
        public string? Deadline { get; set; }
        public string? Notes { get; set; }

        // --- OTOMATİK EKLENECEK ALAN ---
        public DateTime CreatedDate { get; set; } = DateTime.Now;
    }
}
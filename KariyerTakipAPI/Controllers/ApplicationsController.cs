using KariyerTakipAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace KariyerTakipAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ApplicationsController : ControllerBase
    {
        // Veritabanı bağlantımızı tutacağımız değişken
        private readonly AppDbContext _context;

        // Aşçımız işe başlarken kilerin (veritabanının) anahtarını alıyor
        public ApplicationsController(AppDbContext context)
        {
            _context = context;
        }

        // 1. LİSTELEME (GET) - Tüm başvuruları getirir
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ApplicationRecord>>> GetApplications()
        {
            return await _context.Applications.ToListAsync();
        }

        // 2. YENİ EKLEME (POST) - Sisteme yeni bir başvuru kaydeder
        [HttpPost]
        public async Task<ActionResult<ApplicationRecord>> PostApplication(ApplicationRecord application)
        {
            _context.Applications.Add(application);
            await _context.SaveChangesAsync(); // Değişiklikleri veritabanına kaydet

            return CreatedAtAction(nameof(GetApplications), new { id = application.Id }, application);
        }

        // 3. GÜNCELLEME (PUT) - Başvurunun durumunu değiştirir (Örn: Mülakat -> Kabul)
        [HttpPut("{id}")]
        public async Task<IActionResult> PutApplication(int id, ApplicationRecord application)
        {
            if (id != application.Id) return BadRequest();

            _context.Entry(application).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // 4. SİLME (DELETE) - Yanlış girilen bir başvuruyu siler
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteApplication(int id)
        {
            var application = await _context.Applications.FindAsync(id);
            if (application == null) return NotFound();

            _context.Applications.Remove(application);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
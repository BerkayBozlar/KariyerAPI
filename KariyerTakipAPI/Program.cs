using KariyerTakipAPI.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// 1. AWS EC2 AYARI: API'mizin dýþ dünyadan gelen isteklere açýk olmasý için tüm að arayüzlerini (0.0.0.0) dinlemesini saðlýyoruz.
// Port olarak 5000'i belirledik. (AWS EC2 güvenlik duvarýndan bu portu açacaðýz)
builder.WebHost.UseUrls("http://0.0.0.0:5000");

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=kariyer.db"));

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// 2. AWS CORS AYARI: S3'ten gelecek isteklere izin veriyoruz.
builder.Services.AddCors(options =>
{
    options.AddPolicy("AwsIzin", policy =>
    {
        // Þimdilik "AllowAnyOrigin" ile S3 linkimiz belli olana kadar her yerden gelen isteðe açýyoruz.
        // S3 linkini alýnca burayý policy.WithOrigins("http://s3-linkin.com") þeklinde güncelleyebilirsin.
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// 3. HTTPS YÖNLENDÝRMESÝ ÝPTALÝ: EC2'de henüz bir güvenlik sertifikamýz (SSL) olmadýðý için 
// zorunlu HTTPS yönlendirmesini yoruma alýyoruz. Yoksa S3 ile haberleþemez.
// app.UseHttpsRedirection();

// Yeni CORS ayarýmýzý devreye sokuyoruz
app.UseCors("AwsIzin");

app.UseAuthorization();

app.MapControllers();

app.Run();
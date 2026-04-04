using KariyerTakipAPI.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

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


// Yeni CORS ayarýmýzý devreye sokuyoruz
app.UseCors("AwsIzin");

app.UseAuthorization();

app.MapControllers();

app.Run();
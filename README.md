# Kariyer Takip API & Full-Stack Yönetim Paneli

**Kariyer Yolculuğum**, iş ve staj başvurularını karmaşık Excel tablolarından kurtarıp, modern web standartlarında, tek bir merkezden ve güvenli bir şekilde yönetmek amacıyla sıfırdan geliştirilmiş tam yığın (Full-Stack) bir web uygulamasıdır.

🎥 **[Proje Tanıtım ve Mimari Anlatım Videosunu İzlemek İçin Tıklayın]([DRIVE_LINKI_BURAYA_GELECEK](https://drive.google.com/file/d/1wCR1WdalZt66BbP7WOiDHkmSoFojDp0c/view?usp=sharing))**

## Proje Amacı
Bu proje, yazılım mühendisliği süreçlerinin uçtan uca (Frontend, Backend, Veritabanı ve Bulut Dağıtımı) nasıl entegre edilebileceğini kanıtlamak amacıyla geliştirilmiştir. Kullanıcılar, başvurdukları şirketleri, pozisyonları, son başvuru tarihlerini ve mülakat süreçlerini dinamik bir arayüz üzerinden anlık olarak takip edebilir ve güncelleyebilirler.

## Kullanılan Teknolojiler ve Mimari

Sistem, birbirinden bağımsız çalışan ancak RESTful API standartlarıyla haberleşen üç ana katmandan oluşmaktadır:

### 1. Backend (Sunucu ve API Katmanı)
* **Framework:** C# .NET 8.0 (ASP.NET Core Web API)
* **ORM:** Entity Framework Core (Code-First Yaklaşımı)
* **Veritabanı:** SQLite (Hafif ve taşınabilir veri yönetimi)
* **Özellikler:** Asenkron veri işleme, yapılandırılmış CORS politikaları, HTTP (GET, POST, PUT, DELETE) uç noktaları.

### 2. Frontend (Kullanıcı Arayüzü Katmanı)
* **Kütüphane:** React.js
* **Mimari:** JSX, Fonksiyonel Bileşenler (Functional Components) ve React Hooks (`useState`, `useEffect`)
* **Özellikler:** API'den anlık veri çekme (fetch), dinamik durum yönetimi, dinamik tarih hesaplama, modern ve duyarlı (responsive) UI/UX tasarımı.

### 3. Cloud & Deployment (Bulut Dağıtım Katmanı)
Proje yerel ortamdan (localhost) çıkarılarak Amazon Web Services (AWS) üzerinde canlıya alınmıştır.
* **AWS EC2 (Ubuntu):** Backend API'sinin ve SQLite veritabanının 7/24 barındırıldığı Linux sanal sunucusu. SSH üzerinden tünelleme yapılarak yönetilmektedir.
* **AWS S3:** React ile derlenen (build) statik arayüz dosyalarının tüm dünyaya açık bir şekilde barındırıldığı (Static Website Hosting) obje depolama servisi.

## 🌟 Temel Özellikler
* **Yeni Başvuru Ekleme:** Şirket adı, rol, platform ve son tarih bilgileriyle anında kayıt oluşturma.
* **Durum Takibi:** Başvuruları "Test Aşamasında", "Mülakat Aşamasında", "Reddedildi" gibi farklı durum kodlarıyla ve renkleriyle sınıflandırma.
* **Dinamik Geri Sayım:** Son başvuru tarihine (deadline) kalan gün sayısını otomatik hesaplama.
* **Hızlı Notlar:** Her başvuruya özel mülakat notları veya önemli detayları ekleyebilme/düzenleyebilme.

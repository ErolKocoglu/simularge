# Simularge Backend API

Bu proje, Simularge Dashboard uygulaması için geliştirilmiş, Node.js ve Express tabanlı bir RESTful API'dır. Kimlik doğrulama, rol tabanlı yetkilendirme (RBAC) ve veri servisleri sunar.

## 🚀 Teknolojiler
- **Node.js**: Çalışma ortamı.
- **Express.js**: Web çatısı.
- **JWT (JSON Web Token)**: Kimlik doğrulama.
- **Bcrypt.js**: Şifre hashleme.
- **CORS**: Cross-origin kaynak paylaşımı.

## 🛠️ Kurulum ve Çalıştırma

### 1. Bağımlılıkları Yükleyin
```bash
cd backend
npm install
```

### 2. Ortam Değişkenlerini Ayarlayın
`.env` dosyası oluşturun (veya mevcut olanı düzenleyin):
```env
PORT=5000
JWT_SECRET=supersecretkey123
```

### 3. Uygulamayı Başlatın
```bash
npm run dev
# veya
node server.js
```

## 🔐 Kimlik Bilgileri (Ön Tanımlı)
Sistem ilk açıldığında aşağıdaki admin kullanıcısı ile giriş yapılabilir:
- **Kullanıcı Adı:** `admin`
- **Şifre:** `admin123`

## 📡 API Uç Noktaları (Endpoints)

### Auth
- `POST /api/login`: Kullanıcı girişi yapar ve JWT token döner.

### Kullanıcı Yönetimi (Sadece Admin)
- `GET /api/users`: Tüm kullanıcıları listeler.
- `POST /api/users`: Yeni kullanıcı oluşturur.
- `PUT /api/users/:id`: Kullanıcı bilgilerini günceller.
- `DELETE /api/users/:id`: Kullanıcıyı siler.

### Veri Servisleri
- `GET /api/chart-data`: Dashboard için 1D istatistiksel verileri döner.
- `GET /api/chart-data-3d`: 3D Mesh görselleştirmesi için yüzey ve yoğunluk verilerini döner.

## 🏗️ Proje Yapısı
- `/controllers`: API mantığının bulunduğu fonksiyonlar.
- `/routes`: Endpoint tanımlamaları.
- `/middleware`: Auth ve RBAC (Yüksek yetki kontrolü) katmanları.
- `/data`: `mesh.json` (3D veri) ve `users.js` (in-memory veri).
- `/config`: Yapılandırma ayarları.

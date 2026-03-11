# Simularge Frontend Dashboard

Bu proje, Simularge Dashboard uygulaması için geliştirilmiş, Quasar Framework ve Vue 3 (Composition API) tabanlı bir kullanıcı arayüzüdür. Veri analizi, 3D görselleştirme ve kullanıcı yönetimi özelliklerine sahiptir.

## 🚀 Teknolojiler
- **Quasar Framework v2**: UI çatısı.
- **Vue 3 (Composition API)**: Mantıksal yapı.
- **Pinia**: State yönetimi (Auth & Kullanıcı bilgileri).
- **Plotly.js**: 3D Mesh ve yüzey grafikleme.
- **Axios**: API iletişimi.
- **Vue Router**: Sayfa yönlendirme ve Navigasyon Guard.

## 🛠️ Kurulum ve Çalıştırma

### 1. Bağımlılıkları Yükleyin
```bash
cd frontend
npm install
```

### 2. Uygulamayı Geliştirme Modunda Başlatın
```bash
npm run dev
# veya
npx quasar dev
```

### 3. Uygulama Linki
Uygulama varsayılan olarak `http://localhost:9000` adresinde çalışacaktır.

## ✨ Temel Özellikler

### 🔐 Kimlik Doğrulama (Authentication)
- JWT tabanlı giriş sistemi.
- Token bazlı oturum yönetimi (Pinia store).
- Admin olmayan kullanıcıların `/users` sayfasına erişmesini engelleyen yetkilendirme kontrolü.

### 📊 Dashboard & 3D Görselleştirme
- **1D Grafikler**: İstatistiksel zaman serisi verileri.
- **3D Mesh Grafikleri**: Plotly.js kullanılarak oluşturulan etkileşimli yüzey grafikleri.
- **Dinamik Renk Skalası**: Grafiklerin min/max renk dağılımını gerçek zamanlı güncelleyebilme.

### 👥 Kullanıcı Yönetimi (CRUD)
- `q-table` bileşeni ile gelişmiş liste görünümü.
- Responsive dialoglar ve form doğrulama (validation).
- Quasar `Notify` plugin ile görsel geri bildirim sistemi.

## 🏗️ Proje Yapısı
- `src/pages`: `DashboardPage.vue`, `UsersPage.vue`, `LoginPage.vue`.
- `src/components`: `Chart3D.vue` (Özel Plotly bileşeni).
- `src/stores`: `auth.js` (Pinia store).
- `src/boot`: `axios.js` (Backend bağlantı konfigürasyonu).
- `src/router`: Rota tanımları ve güvenlik katmanları.

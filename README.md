# İbrahim ZORLU Eğitim Portalı

Bu proje, öğretmen ve öğrenciler için hazırlanmış; haftalık ödev ve devamsızlık takibi, Google Takvim entegrasyonlu ödev hatırlatmaları, haftalık ders planları, **Oyunlar** bölümü (Ondalık Sayılar Oyunu dâhil), sağ panelde canlı saat ve Türk edebiyatından rastgele alıntılar ile 20 öğrencilik söz hakkı seçicisini içeren modern bir sınıf portalıdır.

## GitHub Pages Üzerinde Beyaz Ekran Olmadan Yayınlama

GitHub Pages, varsayılan olarak depo kökündeki ham `index.html` dosyasını yayınlarsa tarayıcı `/src/main.tsx` dosyasını çalıştıramaz ve **beyaz ekran** oluşur. Bunu önlemek için projeye otomatik GitHub Actions yayını (`.github/workflows/deploy.yml`) ve göreceli yollar (`base: './'`) eklendi.

### 1. Yöntem (Önerilen — Otomatik)
1. Projeyi GitHub deponuza gönderin (push).
2. GitHub’da deponuzu açıp **Settings → Pages** bölümüne gidin.
3. **Build and deployment → Source** seçeneğini **GitHub Actions** yapın.
4. Deponuzdaki **Actions** sekmesinde `GitHub Pages Yayını` tamamlandığında siteniz hatasız olarak açılır.

### 2. Yöntem (Manuel `dist` Yükleme)
1. Bilgisayarınızda terminal açıp şu komutları çalıştırın:
   ```bash
   npm install
   npm run build
   ```
2. Oluşan **`dist` klasörünün içindeki** dosyaları (`index.html`, `assets/`, `.nojekyll`, `404.html`) doğrudan GitHub deponun ana dizinine yükleyin.

## Yönetici Girişi

- **Kullanıcı adı:** `burak`
- **Şifre:** `123456`

Öğrenciler giriş yapmadan tüm içerikleri görüntüleyebilir. Ekleme, düzenleme ve silme işlemleri yalnızca yönetici oturumu açıkken yapılabilir.

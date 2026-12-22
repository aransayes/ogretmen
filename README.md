# İbrahim ZORLU Eğitim Portalı

Bu proje, öğretmen ve öğrenciler için hazırlanmış; haftalık ödev ve devamsızlık takibi, Google Takvim entegrasyonlu ödev hatırlatmaları, haftalık ders planları, sol menüde oyun alanı, sağ panelde canlı saat ve Türk edebiyatından rastgele alıntılar ile 20 öğrencilik söz hakkı seçicisini içeren modern bir sınıf portalıdır.

## GitHub Pages ile Yayınlama

`vite.config.ts` dosyasında `base: './'` ayarı ve hash tabanlı yönlendirme kullanıldığı için uygulama GitHub Pages altında beyaz ekran hatası vermeden çalışır.

1. Projeyi derleyin:
   ```bash
   npm install
   npm run build
   ```
2. Oluşan `dist` klasörünün içindeki `index.html` ve `assets` dosyalarını GitHub deponuza yükleyebilir veya GitHub Actions ile otomatik yayınlayabilirsiniz.

## Yönetici Girişi

- **Kullanıcı adı:** `burak`
- **Şifre:** `123456`

Öğrenciler giriş yapmadan tüm içerikleri görüntüleyebilir. Ekleme, düzenleme ve silme işlemleri yalnızca yönetici oturumu açıkken yapılabilir.

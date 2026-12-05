# GEP1316 - Ödev 5: HTML/CSS ile Kişisel Tanıtım Sayfası

**Öğrenci:** Hüseyin Can Sevinç  
**Öğrenci No:** 2483633  
**Ders:** GEP1316 Kodlama Okuryazarlığı

## Proje

Bu depo, pilotaj ve bilgisayar mühendisliği alanlarını bir araya getiren, mobil uyumlu kişisel tanıtım sayfasını içerir.

## Dosya yapısı

```text
.
├── index.html
├── style.css
├── script.js
├── assets/
│   └── flight-path.svg
├── screenshots/
│   ├── desktop.png
│   └── mobile.png
└── GEP1316_Odev5_Huseyin_Can_Sevinc.pdf
```

## Yerel olarak çalıştırma

1. ZIP dosyasını çıkarın.
2. `index.html` dosyasını bir web tarayıcısında açın.
3. Mobil görünümü test etmek için tarayıcı geliştirici araçlarındaki cihaz simgesini kullanın veya pencereyi daraltın.

İsterseniz klasörde terminal açıp basit bir yerel sunucu çalıştırabilirsiniz:

```bash
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresini açın.

## Erişilebilirlik ve duyarlı tasarım

- Sayfa Türkçe belge dili (`lang="tr"`), anlamlı HTML5 bölümleri, `ul/li` listesi ve tek bir ana `h1` başlığı kullanır.
- Ana içeriğe atlama bağlantısı, klavye odak göstergeleri ve etiketlenmiş form alanları vardır.
- SVG görseline alternatif metin verilmiştir.
- CSS içinde 850 px ve 640 px genişlikleri için duyarlı yerleşim kuralları bulunur.
- Azaltılmış hareket tercihi `prefers-reduced-motion` ile dikkate alınır.
- İletişim formu yalnızca örnek arayüzdür; herhangi bir sunucuya veri göndermez.

## GitHub'a yükleme

1. GitHub'da yeni bir **Public** depo oluşturun (örnek depo adı: `gep1316-odev5-kisisel-tanitim`).
2. Bu klasörün içindeki dosya ve klasörleri deponun kök dizinine yükleyin.
3. Depoda **Settings > Pages** bölümüne gidin.
4. **Deploy from a branch** seçeneğini, `main` dalını ve `/(root)` klasörünü seçip kaydedin.
5. GitHub Pages tarafından verilen canlı adresi doğruladıktan sonra ödev raporundaki depo bağlantısı alanına ekleyin.

**GitHub depo bağlantısı:** Depo kullanıcı hesabında henüz oluşturulmadığı için bu alan bilerek boş bırakılmıştır. Gerçek depo adresi oluşturulduktan sonra eklenmelidir.

## Harici kaynak

- MDN Web Docs, Learn web development: https://developer.mozilla.org/tr/docs/Learn

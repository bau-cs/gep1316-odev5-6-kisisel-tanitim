# GEP1316 - Ödev 5 ve Ödev 6

**Öğrenci:** Hüseyin Can Sevinç  
**Öğrenci No:** 2483633  
**Ders:** GEP1316 Kodlama Okuryazarlığı

Bu depo, pilotaj ve bilgisayar mühendisliği alanlarını bir araya getiren mobil uyumlu kişisel tanıtım sayfasını ve Ödev 6 kapsamında eklenen JavaScript etkileşimlerini içerir.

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
│   ├── mobile.png
│   ├── odev6-desktop.png
│   ├── odev6-mobile.png
│   ├── odev6-dark-mode.png
│   ├── odev6-flight-note.png
│   ├── odev6-form-invalid.png
│   └── odev6-form-success.png
├── GEP1316_Odev5_Huseyin_Can_Sevinc.pdf
└── GEP1316_Odev6_Huseyin_Can_Sevinc.pdf
```

## Ödev 6 etkileşimleri

1. **Koyu / aydınlık mod:** Üst menüdeki düğme sayfanın temasını değiştirir ve `aria-pressed` değerini günceller.
2. **Form doğrulama:** Ad, e-posta ve mesaj alanları kontrol edilir. Boş alan veya hatalı e-posta için kullanıcıya açıklayıcı bir mesaj gösterilir.
3. **Rastgele uçuş notu:** Düğme önceden tanımlanmış kısa notlardan birini gösterir.

Form yalnızca istemci tarafında çalışan bir örnektir. Bilgiler sunucuya gönderilmez; `localStorage` veya çerezlerde saklanmaz. Kullanıcı girdisi sayfaya `innerHTML` ile eklenmez; durum mesajlarında `textContent` kullanılır.

## Yerel olarak çalıştırma

1. Depoyu indirin veya ZIP içeriğini çıkarın.
2. `index.html` dosyasını tarayıcıda açın.
3. Tema düğmesini, formu ve rastgele uçuş notu düğmesini deneyin.
4. Mobil görünümü tarayıcı geliştirici araçlarındaki cihaz görünümüyle kontrol edin.

İsterseniz klasörde terminal açıp yerel sunucu başlatabilirsiniz:

```bash
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresini açın.

## Test edilen durumlar

- Tema düğmesinin açık ve koyu mod arasında geçiş yapması.
- Boş ad alanında uyarı gösterilmesi.
- `ali@` gibi hatalı e-posta adresinde uyarı gösterilmesi.
- Geçerli örnek girişte formun veri göndermediğini bildirmesi.
- Rastgele uçuş notunun değişmesi.
- 390 px mobil görünümde yatay taşma olmaması.

## GitHub'a yükleme

Ödev 5'te kullanılacak depo adıyla aynı depoyu güncelleyin: `gep1316-odev5-kisisel-tanitim`.

1. Mevcut deponuzda `index.html`, `style.css` ve `script.js` dosyalarını bu sürümlerle değiştirin.
2. `assets/` ve `screenshots/` klasörlerini de yükleyin.
3. İki ödevin PDF raporlarını da depo kök dizinine ekleyebilirsiniz.
4. GitHub Pages kullanacaksanız **Settings > Pages > Deploy from a branch > main > /(root)** adımlarını izleyin.

GitHub deposu kullanıcı hesabında oluşturulmadığı için doğrulanmış bir depo bağlantısı bu dosyada verilmemiştir.

## Kaynaklar

- MDN Web Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- OWASP Cross Site Scripting Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html

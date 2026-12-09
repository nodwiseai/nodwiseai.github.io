# Nodwise — Web Sitesi (1.0.9)

## Klasör yapısı

```
nodwise-website/
├── index.html              Sayfanın kendisi
├── css/style.css           Tasarım (uygulamanın 1.0.9 temasıyla aynı renkler)
├── js/
│   ├── config.js           ← AYARLAR: sürüm, indirme dosyaları, iletişim bilgileri
│   └── main.js             Etkileşimler ve TR/EN metinler
├── icons/                  Yeni logo: favicon, uygulama ikonları
└── downloads/
    ├── windows/            Nodwise-Setup-1.0.9.exe (hazır)
    ├── macos/              Nodwise-macOS-Build.zip (hazır)
    └── linux/              Nodwise-1.0.9-x86_64.AppImage (hazır)
```

## 1. Windows dosyasını ekleyin

1. Derlediğiniz `Nodwise-Setup-1.0.9.exe` dosyasını `downloads/windows/` içine koyun
   (oradaki `BURAYA-KOYUN.txt` dosyasını silebilirsiniz).
2. `js/config.js` içinde Windows satırına boyut ve SHA-256 ekleyin:

```js
windows: [
  { id:'win-exe', type:'EXE', label:{tr:'Windows Yükleyici', en:'Windows Installer'}, file:'Nodwise-Setup-1.0.9.exe',
    size:3012345, sha256:'...' }
],
```

Değerleri almak için PowerShell'de:

```powershell
(Get-Item .\downloads\windows\Nodwise-Setup-1.0.9.exe).Length
(Get-FileHash .\downloads\windows\Nodwise-Setup-1.0.9.exe -Algorithm SHA256).Hash.ToLower()
```

Dosya eklenene kadar site Windows indirmesinde "Çok yakında" penceresi gösterir
(bu kontrol site bir sunucuda yayındayken çalışır).

## 2. Yeni sürüm çıkınca

`js/config.js` içinde:

- `RELEASE` → `version` ve `date` (sitedeki tüm sürüm etiketleri buradan gelir),
- her dosyanın `file`, `size` ve `sha256` değerleri.

SHA-256: Windows'ta `Get-FileHash dosya`, macOS/Linux'ta `shasum -a 256 dosya`.

> macOS zip'i oluştururken `.command` dosyasının çalıştırma izni (755) korunmalıdır; aksi hâlde Mac'te
> çift tıklayınca açılmaz.

## 3. Yayınlayın

Klasörün içeriğini (bu yapıyı bozmadan) GitHub Pages deposuna yükleyin. Statik dosya barındıran her servis çalışır.
100 MB üzeri dosyalar için bir dosyayı başka yerde barındırıp `config.js` içinde ilgili satıra
`url:'https://…'` ekleyebilirsiniz.

## Notlar

- Sayfanın üstündeki uygulama önizlemesi 1.0.9 arayüzünün aynısıdır ve denenebilir: görev yazın,
  izin kartını onaylayın ya da reddedin, Build/Plan modunu ve modeli değiştirin, sağlayıcı seçin.
- "… için indir" düğmesi ziyaretçinin işletim sistemini otomatik algılar.
- Sayfa Türkçe / İngilizce; tercih tarayıcıda hatırlanır.

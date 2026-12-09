/* ================================================================
   Nodwise — AYARLAR
   Sitede değiştirmeniz gereken her şey bu dosyada.
   ================================================================ */

/* ----------------------------------------------------------------
   0) SÜRÜM
   Sitede görünen sürüm numarası ve yayın tarihi (YYYY-AA-GG).
   ---------------------------------------------------------------- */
const RELEASE = {
  version: '1.0.9',
  date:    '2026-12-07'
};

/* ----------------------------------------------------------------
   1) İNDİRME DOSYALARI
   Dosyalarınızı şu klasörlere koyun:
     downloads/windows/   → Windows dosyası
     downloads/macos/     → macOS dosyası
     downloads/linux/     → Linux dosyaları

   Dosya adınız aşağıdakinden farklıysa sadece "file" kısmını
   değiştirin (url otomatik oluşur).

   İsteğe bağlı alanlar:
     size   → dosya boyutu (bayt). Butonda "2,8 MB" gibi görünür.
     sha256 → dosyanın SHA-256 özeti. Ziyaretçi kopyalayıp doğrulayabilir.
              (Windows: Get-FileHash dosya.exe   ·   macOS/Linux: shasum -a 256 dosya)
   Dosyayı değiştirdiğinizde bu iki alanı da güncelleyin ya da silin.

   WINDOWS: Nodwise-Setup-1.0.9.exe dosyasını downloads/windows/ içine
   koyduktan sonra aşağıdaki satıra size ve sha256 ekleyin, örnek:
     size:3012345, sha256:'abc123...'
   ---------------------------------------------------------------- */
const DOWNLOADS = {
  windows: [
    { id:'win-exe', type:'EXE', label:{tr:'Windows Yükleyici', en:'Windows Installer'}, file:'Nodwise-Setup-1.0.9.exe',
      size:2874401, sha256:'4700328717d73acd120a88a382f00ec99400a29536caa77f6edc24dd1b883dd9' }
  ],
  macos: [
    { id:'mac-zip', type:'ZIP', label:{tr:'macOS Paketi (.zip)', en:'macOS Package (.zip)'}, file:'Nodwise-macOS-Build.zip',
      size:743788, sha256:'6d58bc3b1126de74a8bd25d19c748f26c5a44f8ecc0469f726ff56e2c40d0710' }
  ],
  linux: [
    { id:'lin-appimage', type:'APP', label:{tr:'AppImage (x86_64)', en:'AppImage (x86_64)'}, file:'Nodwise-1.0.9-x86_64.AppImage',
      size:1460728, sha256:'1d943d7f4ad9f93e635c7fb7ad5ccdfc95e5122b808b0dc284fd3bd50c2ed02c' }
  ]
};

/* ----------------------------------------------------------------
   1b) SİSTEM GEREKSİNİMLERİ ve KURULUM ADIMLARI (indirme kartında görünür)
   ---------------------------------------------------------------- */
const PLATFORM_INFO = {
  windows: {
    req:   {tr:'Windows 10 / 11 · 64 bit · Microsoft Edge (Windows ile gelir)', en:'Windows 10 / 11 · 64-bit · Microsoft Edge (ships with Windows)'},
    steps: {tr:['Yükleyiciyi indirin ve çalıştırın.', 'Sihirbazı izleyin; masaüstü kısayolu isteğe bağlı.', 'Nodwise\'ı açın, sağlayıcınızı bağlayın.'],
            en:['Download and run the installer.', 'Follow the wizard; desktop shortcut is optional.', 'Open Nodwise and connect your provider.']}
  },
  macos: {
    req:   {tr:'Apple Silicon (macOS 11+) ve Intel (macOS 10.15+) · Xcode Komut Satırı Araçları · Chrome veya Edge önerilir', en:'Apple Silicon (macOS 11+) & Intel (macOS 10.15+) · Xcode Command Line Tools · Chrome or Edge recommended'},
    steps: {tr:['Zip dosyasını açın.', 'Nodwise-macOS-Build.command dosyasına sağ tıklayıp “Aç” deyin.', 'Uygulama Mac\'inizde derlenir; iki .dmg hazır olur.'],
            en:['Unzip the package.', 'Right-click Nodwise-macOS-Build.command and choose “Open”.', 'The app is built on your Mac; two .dmg files are produced.']}
  },
  linux: {
    req:   {tr:'x86_64 · glibc 2.28+ (Ubuntu 20.04, Debian 10, Fedora 29 ve üzeri) · libcurl · Chrome, Chromium, Edge veya Brave önerilir', en:'x86_64 · glibc 2.28+ (Ubuntu 20.04, Debian 10, Fedora 29 and later) · libcurl · Chrome, Chromium, Edge or Brave recommended'},
    steps: {tr:['AppImage dosyasını indirin.', 'Çalıştırma izni verin: chmod +x Nodwise-*.AppImage', 'Çift tıklayın ya da terminalden çalıştırın.'],
            en:['Download the AppImage.', 'Make it executable: chmod +x Nodwise-*.AppImage', 'Double-click it or run it from a terminal.']}
  }
};

/* ----------------------------------------------------------------
   2) İLETİŞİM BİLGİLERİ
   ---------------------------------------------------------------- */
const CONTACT = {
  name:  'Erdem Özkaya',
  email: 'ozkayaerdem2010@gmail.com'
};

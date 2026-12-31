# Paw Cursor 🐾

Hewan kecil yang ngikutin kursor di seluruh layar Windows. Panel kontrol gaya jendela retro **CATS.EXE**, 8 hewan dengan efek khas masing-masing, dan efek ledakan kecil pas kamu klik/scroll.

![Panel CATS.EXE](docs/panel.png)

## Fitur

- **8 hewan**: Midnight, Ginger, Calico, Siamese, Tuxedo, Fox, Bunny, Hamster
- **Efek khas tiap hewan** melayang mengelilinginya: bulan, matahari, sparkle, gelembung, musik, daun, hati, biji
- **Efek pas aksi**: klik kiri love-love ♥, klik kanan bintang ✦, klik tengah nada ♪, scroll nada+gelembung, goyang kursor kencang bintang pusing, bangun tidur sparkle
- **Combo**: klik cepat beruntun, efeknya makin banyak dan makin gede
- Klik tetap tembus ke aplikasi di bawahnya (overlay click-through)
- Tidur sendiri setelah 12 detik diam, bangun pas kursor gerak
- ON/OFF besar + Keluar yang jelas, ikon tray, pilihan hewan & ukuran tersimpan
- Offline total, tanpa jaringan, tanpa akun

![Love pas klik kiri](docs/hearts.png)

## Cara pakai (Windows)

1. Download `PawCursor-Windows-v1.2.zip` dari halaman **Releases**
2. Extract dulu (jangan jalankan dari dalam ZIP)
3. Jalankan `CatCursor.exe`
4. Kalau SmartScreen muncul (aplikasi belum ditandatangani): **More info → Run anyway**

Shortcut:
- `Ctrl + Alt + Shift + C` — ON/OFF dari mana saja
- `Ctrl + Alt + Shift + Q` — keluar aplikasi

Catatan RAM: sekitar 300 MB saat jalan (mesin Electron). OFF menyembunyikan hewan tapi aplikasi tetap jalan; Keluar = RAM 0.

## Cara kerja

- Electron overlay transparan click-through di seluruh layar (multi-monitor)
- Panel kontrol terpisah, tidak ikut click-through
- `mouse-helper.c` — helper kecil Windows Raw Input yang melaporkan klik/scroll global (tidak membaca keyboard, tidak ada jaringan) supaya hewan bisa bereaksi walau overlay click-through
- Hewan digambar sebagai SVG rig: kaki, ekor, kepala, telinga, kedip

## Jalanin dari sumber

```bash
cd src
npm install electron
npx electron .
```

Di Windows, compile helper-nya:

```bash
zig cc -target x86_64-windows-gnu -O2 -Wl,--subsystem,windows -o mouse-helper.exe mouse-helper.c -luser32
```

## Privasi

Tidak ada jaringan, tidak ada telemetri, tidak ada data yang dikirim ke mana pun. Pengaturan disimpan lokal di `%APPDATA%\cat-cursor\settings.json`.

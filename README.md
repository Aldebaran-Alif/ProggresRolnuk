<div align="center">

# 📜 Rolnuk Progress

**Jurnal progres _live_ untuk project Roblox Action-RPG [`game-rolnuk`](https://github.com/Aldebaran-Alif/game-rolnuk).**  
Pantau commit, branch fitur, katalog Luau, galeri aset, hingga riwayat prompt AI — langsung dari browser tanpa backend.

[![Live Site](https://img.shields.io/badge/Live_Website-GitHub_Pages-e0b44c?style=for-the-badge&logo=githubpages&logoColor=17130f)](https://aldebaran-alif.github.io/ProggresRolnuk/)
[![Tracked Repo](https://img.shields.io/badge/Tracking-game--rolnuk-8fae6b?style=for-the-badge&logo=github&logoColor=17130f)](https://github.com/Aldebaran-Alif/game-rolnuk)
[![Zero Build](https://img.shields.io/badge/Stack-HTML%20%C2%B7%20CSS%20%C2%B7%20Vanilla_JS-d4583a?style=for-the-badge)](./app.js)

[🌐 Buka Website Live](https://aldebaran-alif.github.io/ProggresRolnuk/) · [📦 Repo Game (`game-rolnuk`)](https://github.com/Aldebaran-Alif/game-rolnuk)

</div>

---

## ✨ Fitur Utama

| Fitur | Apa yang Ditampilkan |
| :--- | :--- |
| 🟢 **Live GitHub Sync** | Mengecek branch, commit, dan jumlah file `.luau` langsung dari GitHub API (dengan ETag caching). |
| 🟩 **Contribution Heatmap** | Grafik aktivitas ala GitHub **dari awal project dibuat sampai hari ini**, lengkap dengan filter per developer, streak terbaik, dan perbandingan 7 hari terakhir. |
| 🔥 **Sedang Dikerjakan** | Otomatis mendeteksi branch fitur yang belum di-merge ke `main`, lengkap dengan jumlah commit dan kategori perubahannya. |
| ⚔️ **Katalog Game Otomatis** | Membaca langsung `WeaponCatalog.luau`, `EnemyConfig.luau`, `QuestDefs.luau`, `SkillCatalog.luau`, dan `ShopCatalog.luau` dari `game-rolnuk`. |
| 🖼️ **Galeri Media & Aset** | Menampilkan seluruh gambar UI & VFX dari repo (termasuk aset **WIP** yang belum merge), lengkap dengan filter, ganti latar (`Kotak` / `Gelap` / `Terang`), dan lightbox. |
| 💬 **Timeline Prompt** | Membaca `prompt-timeline.jsonl` secara live untuk melihat prompt apa saja yang dikerjakan AI developer beserta hasilnya. |
| 🔍 **Commit Detail Modal** | Klik pesan commit mana saja untuk melihat daftar file yang berubah (`added`, `modified`, `removed`) tanpa meninggalkan halaman. |
| 🔔 **Notifikasi + 8 Suara** | Pop-up notifikasi di tengah layar, badge `BARU`, penghitung judul tab, dan 8 pilihan suara notifikasi (CC0). |

---

## ⚡ Cara Kerja (Tanpa Server)

```mermaid
flowchart LR
  A["game-rolnuk (GitHub)"] -->|GitHub REST API & raw| B["ProggresRolnuk (Browser)"]
  A -->|Commits & Branches| B
  A -->|src/shared/*.luau| B
  A -->|assets/ UI & VFX| B
  A -->|prompt-timeline.jsonl| B
  C["update-data.ps1 (Opsional)"] -->|Snapshot awal & LOC Luau| D["data.js"]
  D --> B
```

1. Saat halaman dibuka, [`data.js`](./data.js) menjadi snapshot instan (termasuk total baris Luau).
2. Browser langsung menyinkronkan commit, branch, file `.luau`, katalog, aset gambar, dan `prompt-timeline.jsonl` terbaru dari GitHub.
3. Jika ada commit baru, website otomatis memperbarui tampilan dan memunculkan notifikasi bersuara.

---

## ⚙️ Mode Kecepatan Live (Opsional)

| Mode | Interval Cek | Batas GitHub API | Cara Pakai |
| :--- | :---: | :---: | :--- |
| **Default (Tanpa Token)** | `90 detik` | `60 req / jam` | Langsung buka website |
| **Dengan Token (Disarankan)** | `15 detik` | `5.000 req / jam` | Klik ikon **⚙** di sebelah lencana **LIVE**, lalu tempel *Fine-grained token* (`Public repositories: read-only`) |

> [!NOTE]
> Token disimpan secara lokal di `localStorage` browser masing-masing dan tidak pernah dikirim ke server selain GitHub API.

---

## 📁 Struktur File

```text
ProggresRolnuk/
├── index.html               # Halaman utama, navigasi, & modal preview
├── style.css                # Tema ink & parchment + layout responsif mobile
├── app.js                   # Live GitHub sync, parser Luau, heatmap, & notifikasi
├── data.js                  # Snapshot awal repo (commit, LOC Luau, media, katalog)
├── sounds/                  # 8 efek suara notifikasi (CC0 dari Kenney.nl)
├── update-data.ps1          # (Opsional) Script lokal pembaruan data.js + toast Windows
├── auto-update.bat          # (Opsional) Loop update lokal tiap 10 menit
└── install-auto-update.bat  # (Opsional) Pasang Task Scheduler Windows
```

---

## 🚀 Menjalankan & Hosting Sendiri

- **Buka Lokal:** Klik dua kali [`index.html`](./index.html) — langsung jalan di browser tanpa server.
- **GitHub Pages:** Aktifkan **Settings → Pages → Build and deployment → Branch: `main` / `/ (root)`**.
- **Update Snapshot Lokal (Opsional):**
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\update-data.ps1
  ```

---

<div align="center">

Dibuat untuk memantau perkembangan **`game-rolnuk`** · Efek suara oleh [Kenney.nl](https://kenney.nl/assets/interface-sounds) (CC0)

</div>

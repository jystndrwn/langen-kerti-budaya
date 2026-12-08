# Perancangan Diagram UML — Sistem Pemesanan Sanggar Seni Langen Kerti Budaya

Dokumen ini disusun sesuai ketentuan tugas mata kuliah **Metode dan Model Pengembangan Perangkat Lunak** untuk prototipe situs web pemesanan **Sanggar Seni Langen Kerti Budaya** (area layanan Kecamatan Seririt & Kecamatan Banjar, pemesanan diarahkan ke WhatsApp `085737276342`, tanpa pembayaran di web).

---

## 1. Use Case Diagram & Narasi 3 Rancangan

```mermaid
flowchart LR
    Pemesan(["Pemesan / Klien"])
    Pemilik(["Pemilik Sanggar / Admin"])

    subgraph Sistem["Sistem Pemesanan Sanggar Seni Langen Kerti Budaya"]
        UC1["UC-01: Memilih Paket, Kategori Gamelan (Mulai dari) & Simulasi Tarif"]
        UC2["UC-02: Mengecek Ketersediaan Tanggal di Tab Jadwal"]
        UC3["UC-03: Mengirim Pesanan ke WhatsApp Pemilik Sanggar"]
        UC4["UC-04: Login Pengelola (No. Telepon & PIN)"]
        UC5["UC-05: Mengelola Jadwal Terisi (Kategori, Upacara, Wilayah)"]
        UC6["UC-06: Menyepakati Pembayaran & Transport via WhatsApp"]
    end

    Pemesan --> UC1
    Pemesan --> UC2
    Pemesan --> UC3

    Pemilik --> UC4
    Pemilik --> UC5
    Pemilik --> UC6
```

### Narasi Rancangan 1 — UC-01: Memilih Paket, Kategori Gamelan & Simulasi Tarif
| Aksi Aktor (Pemesan) | Reaksi Sistem |
| :--- | :--- |
| **Skenario Normal** | |
| 1. Mengklik **SANGGAR SENI LANGEN KERTI BUDAYA** dan memilih paket (**Sekha + Gamelan** atau **Sekha Saja**). | |
| 2. Memilih salah satu kategori gamelan (**Gong Kebyar**, **Angklung**, **Bleganjur**, **Gender**, atau **Selonding**) yang menampilkan tarif awal (*Mulai dari*) berlatar foto instrumen, lalu memilih jenis upacara. | 3. Menampilkan kategori terpilih dan estimasi tarif area Seririt & Banjar (tanpa menampilkan jumlah penabuh/shift). |
| **Skenario Alternatif** | |
| 1. Memilih kategori **Gender** pada upacara **Manusa Yadnya — Metatah** (atau **Metatah + Ngewayang**). | 2. Menampilkan tombol `+` / `-` untuk mengatur jumlah orang yang ditatah. |
| 3. Mengatur jumlah orang yang ditatah. | 4. Menghitung ulang tarif otomatis (`Rp100.000 × jumlah orang ditatah × 2 penabuh`, ditambah sewa gamelan `Rp500.000` jika Sekha + Gamelan, serta fee dalang `Rp1.000.000` jika Ngewayang). |

### Narasi Rancangan 2 — UC-02: Mengecek Status Ketersediaan Tanggal di Tab Jadwal
| Aksi Aktor (Pemesan) | Reaksi Sistem |
| :--- | :--- |
| **Skenario Normal** | |
| 1. Membuka tab **Jadwal** lalu memilih tanggal (tanggal/bulan/tahun) acara. | 2. Memeriksa data jadwal yang dikelola Ketua Sanggar. |
| | 3. Menampilkan status **Tanggal Masih Kosong** dan tombol **Pesan di Tanggal Ini →** menuju pemilihan paket. |
| **Skenario Alternatif** | |
| 1. Memilih tanggal yang sudah memiliki jadwal terisi. | 2. Menampilkan daftar **jam terisi** beserta keterangan acaranya pada tanggal tersebut agar pemesan dapat menghindari jam bentrok. |
| 3. Memilih tanggal lain atau jam berbeda saat pemesanan (default `07:00–14:00 WITA`). | 4. Memperbarui status ketersediaan secara langsung. |

### Narasi Rancangan 3 — UC-03: Mengirim Pesanan ke WhatsApp Pemilik Sanggar
| Aksi Aktor (Pemesan) | Reaksi Sistem |
| :--- | :--- |
| **Skenario Normal** | |
| 1. Mengklik **Buka Maps** (atau melihat **Tutorial** video cara salin tautan Maps), lalu menempelkan tautan *Share* lokasi dan patokan alamat *(opsional)*. | 2. Mendeteksi wilayah (**Masih dalam jangkauan** untuk Kec. Seririt/Banjar, atau **Di luar jangkauan**). |
| 3. Mengklik **Kirim Pesanan ke WhatsApp**. | 4. Menyusun pesan otomatis teks polos sesuai paket (**Sekha Saja** / **Sekha + Gamelan**) dan mengarahkan ke WhatsApp `085737276342`. |
| **Skenario Alternatif** | |
| 1. Pemesan melewati pengisian lokasi Google Maps & alamat, atau menempel tautan pendek `maps.app.goo.gl`. | 2. Pesanan tetap dapat dikirim ke WhatsApp tanpa terblokir, dengan keterangan wilayah menyusul atau sesuai tautan Google Maps. |

---

## 2. Activity Diagram (3 Diagram)

### Activity Diagram 1 — Pemilihan Paket, Kategori, & Perhitungan Tarif
```mermaid
flowchart TD
    Start(["Mulai"]) --> A1["Pemesan membuka situs web sanggar"]
    A1 --> A2["Pemesan memilih paket: Sekha + Gamelan atau Sekha Saja"]
    A2 --> A3["Pemesan memilih kategori gamelan & jenis upacara"]
    A3 --> D1{"Kategori Gender Metatah?"}
    D1 -->|"Ya"| A4["Pemesan mengatur jumlah orang yang ditatah (+ / -)"]
    A4 --> D2{"Dengan Ngewayang / Dalang?"}
    D2 -->|"Ya"| A5["Sistem menambahkan fee dalang Rp1.000.000"]
    D2 -->|"Tidak"| A6["Sistem menghitung tarif penabuh & gamelan"]
    A5 --> A6
    D1 -->|"Tidak"| A7["Sistem menampilkan tarif standar kategori (per shift 7 jam / acara)"]
    A6 --> End(["Selesai — Estimasi Tarif Tampil"])
    A7 --> End
```

### Activity Diagram 2 — Pengecekan Ketersediaan Tanggal di Tab Jadwal
```mermaid
flowchart TD
    Start(["Mulai"]) --> B1["Pemesan membuka tab Jadwal & memilih tanggal acara"]
    B1 --> B2["Sistem memeriksa daftar jadwal terisi pada tanggal tersebut"]
    B2 --> D1{"Ada Jadwal Terisi?"}
    D1 -->|"Ya"| B3["Sistem menampilkan daftar jam terisi & keterangan acara"]
    B3 --> B4["Pemesan dapat memilih tanggal lain atau jam berbeda (default 07:00–14:00)"]
    B4 --> B1
    D1 -->|"Tidak"| B5["Sistem menampilkan status 'Tanggal Masih Kosong'"]
    B5 --> B6["Pemesan klik 'Pesan di Tanggal Ini' menuju pemesanan"]
    B6 --> End(["Selesai"])
```

### Activity Diagram 3 — Pengisian Data & Pengiriman Pesanan ke WhatsApp
```mermaid
flowchart TD
    Start(["Mulai"]) --> C1["Pemesan klik tombol 'Pesan via WA'"]
    C1 --> C2["Sistem membuka formulir konfirmasi pesanan"]
    C2 --> C3["Pemesan mengisi nama, tanggal/jam (07:00–14:00), & lokasi Maps/tutorial (opsional)"]
    C3 --> D1{"Lokasi di luar Seririt & Banjar?"}
    D1 -->|"Ya"| C4["Sistem menampilkan status 'Di luar jangkauan (+ Transport)'"]
    D1 -->|"Tidak / Opsional"| C5["Sistem menampilkan status 'Masih dalam jangkauan' / konfirmasi WA"]
    C4 --> C6["Pemesan klik 'Kirim Pesanan ke WhatsApp'"]
    C5 --> C6
    C6 --> C7["Sistem mengarahkan ke WhatsApp pemilik sanggar (085737276342)"]
    C7 --> C8["Pemesan & pemilik sanggar menyepakati pembayaran via WhatsApp"]
    C8 --> End(["Selesai"])
```

---

## 3. Sequence Diagram (3 Diagram)

### Sequence Diagram 1 (Utama) — Proses Pemesanan Sekha Gamelan ke WhatsApp
```mermaid
sequenceDiagram
    actor Pemesan
    participant UI as "Halaman Pemesanan Web"
    participant Ctrl as "BookingController"
    participant DB as "Data Jadwal & Tarif"
    participant WA as "WhatsApp Pemilik (085737276342)"

    Pemesan->>UI: Pilih paket (Sekha + Gamelan / Sekha Saja)
    Pemesan->>UI: Pilih kategori gamelan & jenis upacara
    UI->>Ctrl: hitungTarif(paket, kategori, upacara, jmlDitatah)
    Ctrl->>DB: ambilDataTarif(kategori)
    DB-->>Ctrl: rincianTarif
    Ctrl-->>UI: tampilkan estimasi tarif

    Pemesan->>UI: Pilih tanggal acara
    UI->>Ctrl: cekKetersediaan(tanggal)
    Ctrl->>DB: cekJadwal(tanggal)
    DB-->>Ctrl: status ("Kosong")
    Ctrl-->>UI: tampilkan status "Kosong"

    Pemesan->>UI: Isi nama, wilayah, alamat & klik "Kirim Pesanan ke WhatsApp"
    UI->>Ctrl: buatTautanWhatsApp(dataPesanan)
    Ctrl-->>UI: urlWhatsApp (wa.me/6285737276342)
    UI->>WA: Buka chat WhatsApp dengan rincian pesanan otomatis
    WA-->>Pemesan: Pemilik sanggar menyepakati pembayaran & transport
```

### Sequence Diagram 2 — Perhitungan Tarif Khusus Gender (Metatah & Ngewayang)
```mermaid
sequenceDiagram
    actor Pemesan
    participant UI as "Kartu Kategori Gender"
    participant Calc as "TarifCalculator"

    Pemesan->>UI: Pilih jenis upacara ("Manusa Yadnya — Metatah" / "+ Ngewayang")
    Pemesan->>UI: Klik tombol (+) atau (-) jumlah orang ditatah
    UI->>Calc: hitungTarifGender(paket, upacara, jumlahDitatah)
    Calc->>Calc: honorPenabuh = jumlahDitatah * 100000 * 2
    Calc->>Calc: sewaGamelan = (paket == "Sekha + Gamelan") ? 500000 : 0
    Calc->>Calc: feeDalang = (upacara == "Metatah + Ngewayang") ? 1000000 : 0
    Calc-->>UI: totalTarif & rincianPerhitungan
    UI-->>Pemesan: Perbarui tampilan total estimasi tarif
```

### Sequence Diagram 3 — Login Pengelola & Pembaruan Status Jadwal Sanggar
```mermaid
sequenceDiagram
    actor Pemesan
    actor Pemilik as "Pengelola Sanggar"
    participant UIAdm as "Panel Khusus Pengelola"
    participant UI as "Tab Jadwal Konsumen"
    participant DB as "JadwalSanggar"

    Pemilik->>UIAdm: Login dengan No. Telepon & PIN (6 digit angka)
    UIAdm->>UIAdm: Validasi No. Telepon & PIN (efek getar jika salah)
    UIAdm-->>Pemilik: Buka Dashboard Kelola Jadwal

    Pemilik->>UIAdm: Pilih tanggal, jam (default 07:00–14:00), kategori, upacara, & wilayah
    UIAdm->>DB: tambahJadwal(tanggal, jam, kategori, upacara, wilayah)
    DB-->>UIAdm: Jadwal tersimpan

    Pemesan->>UI: Buka tab Jadwal & pilih tanggal (mis. 2026-12-15)
    UI->>DB: getJadwalTanggal("2026-12-15")
    DB-->>UI: Daftar jam terisi + keterangan acara
    UI-->>Pemesan: Tampilkan jam terisi pada tanggal tersebut
```

---

## 4. Class Diagram (Hubungan Antar Objek Data)

```mermaid
classDiagram
    class Pemesan {
        +int idPemesan
        +String nama
        +String wilayahKecamatan
        +String alamatLengkap
        +buatPesananWA()
    }

    class KategoriGamelan {
        +String idKategori
        +String namaKategori
        +int jumlahPenabuh
        +String durasiShift
        +double hargaDenganGamelan
        +double hargaSekhaSaja
        +hitungTarif(String paket, String upacara, int jmlDitatah)
    }

    class JenisUpacara {
        +int idUpacara
        +String namaUpacara
        +boolean adaDalang
        +double feeDalang
    }

    class JadwalSanggar {
        +Date tanggal
        +Time jamMulai
        +Time jamSelesai
        +String statusKetersediaan
        +String keteranganAcara
        +cekBentrok(Date tanggal, Time mulai, Time selesai)
    }

    class PesananWhatsApp {
        +String idPesanan
        +String paketLayanan
        +Date tanggalAcara
        +int jumlahDitatah
        +double estimasiTarif
        +boolean luarSeriritBanjar
        +String nomorTujuanWA
        +generatePesanWA()
    }

    class PemilikSanggar {
        +String namaSanggar
        +String noTeleponLogin
        +String pinLogin
        +String noWhatsApp
        +boolean login(String noTelp, String pin)
        +tambahJadwal(Date tanggal, Time mulai, Time selesai, String kategori, String upacara, String wilayah)
        +hapusJadwal(int idJadwal)
        +sepakatiPembayaran(PesananWhatsApp pesanan)
    }

    KategoriGamelan "1" --> "1..*" JenisUpacara : mendukung
    Pemesan "1" --> "0..*" PesananWhatsApp : mengirim
    KategoriGamelan "1" --> "0..*" PesananWhatsApp : dipilih pada
    JadwalSanggar "1" --> "0..1" PesananWhatsApp : menentukan ketersediaan
    PemilikSanggar "1" --> "0..*" JadwalSanggar : mengelola
    PemilikSanggar "1" --> "0..*" PesananWhatsApp : menerima via WA

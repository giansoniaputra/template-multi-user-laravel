# Panduan Manajemen Role & Permission

## Table of Contents

1. [Pendahuluan](#pendahuluan)
2. [Struktur Role](#struktur-role)
3. [Struktur Menu & Permission](#struktur-menu--permission)
4. [Cara Menggunakan](#cara-menggunakan)
5. [Contoh Implementasi](#contoh-implementasi)

---

## Pendahuluan

Sistem manajemen role dan permission ini dirancang untuk mengontrol akses pengguna berdasarkan peran (role) yang dimiliki. Sistem menggunakan struktur 2 level menu untuk memudahkan navigasi dan pengelolaan hak akses.

### Fitur Utama

- **Multi-level Role**: ADMIN, USER, MANAGER
- **2-Level Menu Structure**: Menu utama dan sub-menu
- **Flexible Permission**: Setiap role dapat memiliki kombinasi permission yang berbeda
- **Dynamic Access Control**: Akses dapat diatur secara real-time

---

## Struktur Role

### 1. ADMIN

- **Deskripsi**: Administrator dengan akses penuh
- **Hak Akses**: Semua permission tersedia
- **Penggunaan**: Untuk super admin yang mengelola seluruh sistem

### 2. USER

- **Deskripsi**: Pengguna biasa dengan akses terbatas
- **Hak Akses**:
    - Dashboard
    - Jenis Obat
- **Penggunaan**: Untuk staf dengan akses dasar

### 3. MANAGER

- **Deskripsi**: Manager dengan akses menengah
- **Hak Akses**:
    - Dashboard
    - Master Data
    - Jenis Obat
    - Role Management
- **Penggunaan**: Untuk supervisor atau manager yang membutuhkan akses lebih luas dari USER

---

## Struktur Menu & Permission

### Level 1: Menu Utama

| No  | Menu                  | Icon                  | Route             | Order |
| --- | --------------------- | --------------------- | ----------------- | ----- |
| 1   | Dashboard             | feather-home          | home              | 1     |
| 2   | Transaksi             | feather-shopping-cart | -                 | 2     |
| 3   | Master Data           | feather-briefcase     | -                 | 3     |
| 4   | User                  | feather-users         | register          | 4     |
| 5   | Role Management       | feather-shield        | roles.index       | 5     |
| 6   | Permission Management | feather-lock          | permissions.index | 6     |

### Level 2: Sub-Menu

#### Transaksi

| No  | Sub-Menu  | Icon                 | Route | Order |
| --- | --------- | -------------------- | ----- | ----- |
| 1   | Penjualan | feather-dollar-sign  | -     | 1     |
| 2   | Pembelian | feather-shopping-bag | -     | 2     |

#### Master Data

| No  | Sub-Menu   | Icon                  | Route            | Order |
| --- | ---------- | --------------------- | ---------------- | ----- |
| 1   | Jenis Obat | fas fa-clipboard-list | jenis-obat.index | 1     |

### Struktur Hierarki Lengkap

```
Dashboard (Menu Utama)
└── Langsung akses ke halaman dashboard

Transaksi (Menu Utama)
├── Penjualan (Sub-Menu)
└── Pembelian (Sub-Menu)

Master Data (Menu Utama)
└── Jenis Obat (Sub-Menu)

User (Menu Utama)
└── Langsung akses ke halaman user

Role Management (Menu Utama)
└── Langsung akses ke halaman role management

Permission Management (Menu Utama)
└── Langsung akses ke halaman permission management
```

### Catatan Penting

- Sistem hanya menggunakan **2 level menu**: Menu Utama dan Sub-Menu
- Tidak ada level ketiga (sub-sub-menu)
- Setiap sub-menu berada di bawah satu menu utama
- Menu tanpa sub-menu akan langsung mengarah ke halaman/route tertentu

---

## Cara Menggunakan

### 1. Menjalankan Seeder

Untuk menginisialisasi data role dan permission:

```bash
# Jalankan Role Seeder
php artisan db:seed --class=RoleSeeder

# Jalankan Permission Seeder
php artisan db:seed --class=PermissionSeeder

# Atau jalankan semua seeder
php artisan db:seed
```

### 2. Menambah Role Baru

Edit file `database/seeders/RoleSeeder.php`:

```php
$roles = [
    ['name' => 'ADMIN', 'description' => 'Administrator with full access'],
    ['name' => 'USER', 'description' => 'Regular user with limited access'],
    ['name' => 'MANAGER', 'description' => 'Manager with intermediate access'],
    ['name' => 'SUPERVISOR', 'description' => 'Supervisor role'], // Role baru
];
```

### 3. Menambah Permission Baru

Edit file `database/seeders/PermissionSeeder.php`:

```php
$permissions = [
    // Menu baru
    ['name' => 'laporan.view', 'description' => 'View laporan menu',
     'menu_name' => 'Laporan', 'route_name' => null,
     'icon' => 'feather-file-text', 'parent_id' => null, 'order' => 7],

    // Sub-menu baru
    ['name' => 'laporan_penjualan.view', 'description' => 'View laporan penjualan',
     'menu_name' => 'Laporan Penjualan', 'route_name' => 'laporan.penjualan',
     'icon' => 'feather-bar-chart', 'parent_id' => null, 'order' => 1],
];
```

Kemudian set parent relationship:

```php
$laporan = Permission::where('name', 'laporan.view')->first();
$laporanPenjualan = Permission::where('name', 'laporan_penjualan.view')->first();

if ($laporan && $laporanPenjualan) {
    $laporanPenjualan->update(['parent_id' => $laporan->id]);
}
```

### 4. Mengatur Permission untuk Role

Edit bagian assignment di `PermissionSeeder.php`:

```php
if ($userRole) {
    $userRole->permissions()->sync([
        Permission::where('name', 'dashboard.view')->first()->id,
        Permission::where('name', 'jenis_obat.view')->first()->id,
        Permission::where('name', 'penjualan.view')->first()->id, // Tambah permission baru
    ]);
}
```

### 5. Menggunakan Permission di Controller

```php
use Illuminate\Support\Facades\Gate;

public function index()
{
    if (!Gate::allows('dashboard.view')) {
        abort(403);
    }

    // Logic controller
}

// Atau menggunakan middleware di routes/web.php
Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware('can:dashboard.view');
```

### 6. Menampilkan Menu di View

Contoh implementasi di Blade template:

```blade
@if(Gate::allows('dashboard.view'))
    <a href="{{ route('home') }}" class="nav-link">
        <i class="feather-home"></i>
        <span>Dashboard</span>
    </a>
@endif

@if(Gate::allows('transaksi.view'))
    <div class="nav-item has-sub">
        <a href="#" class="nav-link">
            <i class="feather-shopping-cart"></i>
            <span>Transaksi</span>
        </a>
        <ul class="nav-sub">
            @if(Gate::allows('penjualan.view'))
                <li><a href="#">Penjualan</a></li>
            @endif
            @if(Gate::allows('pembelian.view'))
                <li><a href="#">Pembelian</a></li>
            @endif
        </ul>
    </div>
@endif
```

---

## Contoh Implementasi

### Contoh 1: Membuat Menu "Laporan" dengan Sub-menu

**Step 1**: Tambah permission di seeder

```php
// Menu Laporan (Level 1)
['name' => 'laporan.view', 'description' => 'View laporan menu',
 'menu_name' => 'Laporan', 'route_name' => null,
 'icon' => 'feather-file-text', 'parent_id' => null, 'order' => 7],

// Sub-menu Laporan Penjualan (Level 2)
['name' => 'laporan_penjualan.view', 'description' => 'View laporan penjualan',
 'menu_name' => 'Laporan Penjualan', 'route_name' => 'laporan.penjualan',
 'icon' => 'feather-bar-chart', 'parent_id' => null, 'order' => 1],

// Sub-menu Laporan Pembelian (Level 2)
['name' => 'laporan_pembelian.view', 'description' => 'View laporan pembelian',
 'menu_name' => 'Laporan Pembelian', 'route_name' => 'laporan.pembelian',
 'icon' => 'feather-pie-chart', 'parent_id' => null, 'order' => 2],
```

**Step 2**: Set parent relationship

```php
$laporan = Permission::where('name', 'laporan.view')->first();
$laporanPenjualan = Permission::where('name', 'laporan_penjualan.view')->first();
$laporanPembelian = Permission::where('name', 'laporan_pembelian.view')->first();

if ($laporan && $laporanPenjualan) {
    $laporanPenjualan->update(['parent_id' => $laporan->id]);
}
if ($laporan && $laporanPembelian) {
    $laporanPembelian->update(['parent_id' => $laporan->id]);
}
```

**Step 3**: Assign ke role

```php
if ($managerRole) {
    $managerRole->permissions()->sync([
        Permission::where('name', 'dashboard.view')->first()->id,
        Permission::where('name', 'master_data.view')->first()->id,
        Permission::where('name', 'jenis_obat.view')->first()->id,
        Permission::where('name', 'role.view')->first()->id,
        Permission::where('name', 'laporan.view')->first()->id, // Tambah akses laporan
    ]);
}
```

### Contoh 2: Membuat Role Baru "SUPERVISOR"

**Step 1**: Tambah role di RoleSeeder

```php
$roles = [
    ['name' => 'ADMIN', 'description' => 'Administrator with full access'],
    ['name' => 'USER', 'description' => 'Regular user with limited access'],
    ['name' => 'MANAGER', 'description' => 'Manager with intermediate access'],
    ['name' => 'SUPERVISOR', 'description' => 'Supervisor with transaction access'],
];
```

**Step 2**: Assign permission di PermissionSeeder

```php
$supervisorRole = Role::where('name', 'SUPERVISOR')->first();

if ($supervisorRole) {
    $supervisorRole->permissions()->sync([
        Permission::where('name', 'dashboard.view')->first()->id,
        Permission::where('name', 'transaksi.view')->first()->id,
        Permission::where('name', 'penjualan.view')->first()->id,
        Permission::where('name', 'pembelian.view')->first()->id,
    ]);
}
```

---

## Tips & Best Practices

1. **Naming Convention**: Gunakan format `module.action` untuk nama permission (contoh: `transaksi.view`, `penjualan.create`)
2. **Order Management**: Atur `order` untuk mengurutkan tampilan menu
3. **Icon Selection**: Gunakan icon yang konsisten (feather icons atau font awesome)
4. **Route Naming**: Pastikan route_name sesuai dengan yang didefinisikan di `routes/web.php`
5. **Testing**: Selalu test permission setelah perubahan dengan user yang berbeda
6. **Backup**: Backup database sebelum menjalankan seeder di production

---

## Troubleshooting

### Permission tidak muncul di menu

- Pastikan parent_id sudah di-set dengan benar
- Cek apakah user memiliki permission yang sesuai
- Verify route_name sudah terdaftar di routes/web.php

### Seeder gagal

- Pastikan koneksi database sudah benar
- Cek apakah tabel permissions dan roles sudah ada
- Run `php artisan migrate:fresh` untuk reset database

### Gate/Policy tidak bekerja

- Pastikan user sudah login dan memiliki role
- Cek konfigurasi AuthServiceProvider
- Verify permission name sesuai dengan yang ada di database

---

## Kontak & Support

Untuk pertanyaan lebih lanjut, hubungi tim development atau referensi dokumentasi Laravel resmi:

- Laravel Documentation: https://laravel.com/docs
- Laravel Authorization: https://laravel.com/docs/authorization

---

_Document Version: 1.0_  
_Last Updated: 2026_

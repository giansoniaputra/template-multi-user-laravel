<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            margin: 20px;
            color: #333;
        }
        h1 {
            color: #2c3e50;
            border-bottom: 2px solid #3498db;
            padding-bottom: 10px;
        }
        h2 {
            color: #34495e;
            margin-top: 30px;
        }
        h3 {
            color: #7f8c8d;
            margin-top: 20px;
        }
        .date {
            color: #7f8c8d;
            font-style: italic;
            margin-bottom: 30px;
        }
        ul, ol {
            margin: 10px 0;
            padding-left: 20px;
        }
        li {
            margin: 5px 0;
        }
        code {
            background-color: #f8f9fa;
            padding: 2px 5px;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
        }
        .note {
            background-color: #fff3cd;
            border-left: 4px solid #ffc107;
            padding: 10px;
            margin: 15px 0;
        }
        .example {
            background-color: #d4edda;
            border-left: 4px solid #28a745;
            padding: 10px;
            margin: 15px 0;
        }
    </style>
</head>
<body>
    <h1>{{ $title }}</h1>
    <p class="date">Tanggal: {{ $date }}</p>

    <h2>Pendahuluan</h2>
    <p>Dokumen ini menjelaskan cara penggunaan sistem Role Management dengan struktur menu hierarki 3 level (Menu, Sub Menu, dan Sub-Sub Menu) yang ditampilkan di headbar aplikasi.</p>

    <h2>Struktur Menu</h2>
    <p>Sistem menu menggunakan struktur hierarki 3 level:</p>
    <ul>
        <li><strong>Level 1 - Menu Utama:</strong> Menu utama yang ditampilkan di headbar</li>
        <li><strong>Level 2 - Sub Menu:</strong> Menu yang muncul sebagai dropdown dari menu utama</li>
        <li><strong>Level 3 - Sub-Sub Menu:</strong> Menu yang muncul sebagai nested dropdown dari sub menu</li>
    </ul>

    <h3>Contoh Struktur Menu</h3>
    <div class="example">
        <ul>
            <li>Transaksi (Menu Utama)
                <ul>
                    <li>Penjualan (Sub Menu)
                        <ul>
                            <li>Penjualan Create (Sub-Sub Menu)</li>
                            <li>Penjualan Edit (Sub-Sub Menu)</li>
                            <li>Penjualan Delete (Sub-Sub Menu)</li>
                        </ul>
                    </li>
                    <li>Pembelian (Sub Menu)
                        <ul>
                            <li>Pembelian Create (Sub-Sub Menu)</li>
                            <li>Pembelian Edit (Sub-Sub Menu)</li>
                        </ul>
                    </li>
                </ul>
            </li>
        </ul>
    </div>

    <h2>Cara Menambahkan Menu Baru</h2>
    <p>Untuk menambahkan menu baru, ikuti langkah-langkah berikut:</p>

    <h3>1. Tambah Permission di Database</h3>
    <p>Edit file <code>database/seeders/PermissionSeeder.php</code> dan tambahkan permission baru:</p>
    <pre><code>// Contoh menambahkan menu baru
['name' => 'menu_baru.view', 'description' => 'View menu baru', 'menu_name' => 'Menu Baru', 'route_name' => null, 'icon' => 'feather-star', 'parent_id' => null, 'order' => 8],</code></pre>

    <h3>2. Atur Hubungan Parent-Child</h3>
    <p>Setelah membuat semua permissions, atur hubungan parent_id di bagian bawah seeder:</p>
    <pre><code>// Set parent relationships
$menuBaru = Permission::where('name', 'menu_baru.view')->first();
$subMenu = Permission::where('name', 'sub_menu.view')->first();

// Set sub menu sebagai child dari menu baru
if ($menuBaru && $subMenu) {
    $subMenu->update(['parent_id' => $menuBaru->id]);
}</code></pre>

    <h3>3. Jalankan Seeder</h3>
    <p>Jalankan perintah berikut di terminal:</p>
    <pre><code>php artisan db:seed --class=PermissionSeeder</code></pre>

    <h2>Aturan Tampilan Menu di Headbar</h2>
    <p>Sistem headbar secara otomatis menampilkan menu sesuai aturan berikut:</p>

    <h3>1. Menu dengan Sub Menu</h3>
    <p>Jika menu memiliki children (sub menu), maka:</p>
    <ul>
        <li>Menu ditampilkan sebagai dropdown toggle</li>
        <li>Sub menu muncul sebagai isi dropdown</li>
        <li>Jika sub menu memiliki children (sub-sub menu), maka sub menu juga menjadi dropdown</li>
    </ul>

    <h3>2. Menu tanpa Sub Menu</h3>
    <p>Jika menu tidak memiliki children, maka:</p>
    <ul>
        <li>Menu ditampilkan sebagai link langsung</li>
        <li>Tidak ada dropdown</li>
        <li>Langsung redirect ke route yang ditentukan</li>
    </ul>

    <div class="note">
        <strong>Catatan:</strong> Menu hanya akan ditampilkan jika user yang sedang login memiliki permission untuk menu tersebut.
    </div>

    <h2>Field Permission yang Penting</h2>
    <p>Berikut adalah field-field penting dalam tabel permissions:</p>
    <ul>
        <li><strong>name:</strong> Nama unik permission (misal: 'transaksi.view')</li>
        <li><strong>description:</strong> Deskripsi permission</li>
        <li><strong>menu_name:</strong> Nama menu yang ditampilkan di headbar</li>
        <li><strong>route_name:</strong> Nama route Laravel (jika ada)</li>
        <li><strong>icon:</strong> Class icon (misal: 'feather-home')</li>
        <li><strong>parent_id:</strong> ID permission parent (untuk hierarki)</li>
        <li><strong>order:</strong> Urutan tampilan menu</li>
    </ul>

    <h2>Permission Check</h2>
    <p>Setiap level menu melakukan pengecekan permission:</p>
    <ul>
        <li>Menu utama: <code>auth()->user()->hasPermission($menuPermission->name)</code></li>
        <li>Sub menu: <code>auth()->user()->hasPermission($childPermission->name)</code></li>
        <li>Sub-sub menu: <code>auth()->user()->hasPermission($subChildPermission->name)</code></li>
    </ul>

    <h2>Contoh Implementasi Lengkap</h2>
    <p>Berikut adalah contoh lengkap implementasi menu "Transaksi" dengan sub menu "Penjualan" dan sub-sub menu:</p>

    <h3>1. Tambah Permissions</h3>
    <pre><code>// Transaksi Menu (Level 1)
['name' => 'transaksi.view', 'description' => 'View transaksi menu', 'menu_name' => 'Transaksi', 'route_name' => null, 'icon' => 'feather-shopping-cart', 'parent_id' => null, 'order' => 2],

// Penjualan Sub Menu (Level 2)
['name' => 'penjualan.view', 'description' => 'View penjualan menu', 'menu_name' => 'Penjualan', 'route_name' => null, 'icon' => 'feather-dollar-sign', 'parent_id' => null, 'order' => 0],

// Penjualan Sub-Sub Menu (Level 3)
['name' => 'penjualan.create', 'description' => 'Create penjualan', 'menu_name' => 'Penjualan Create', 'route_name' => null, 'icon' => 'feather-plus', 'parent_id' => null, 'order' => 0],
['name' => 'penjualan.edit', 'description' => 'Edit penjualan', 'menu_name' => 'Penjualan Edit', 'route_name' => null, 'icon' => 'feather-edit', 'parent_id' => null, 'order' => 0],</code></pre>

    <h3>2. Atur Parent Relationships</h3>
    <pre><code>$transaksi = Permission::where('name', 'transaksi.view')->first();
$penjualan = Permission::where('name', 'penjualan.view')->first();
$penjualanCreate = Permission::where('name', 'penjualan.create')->first();
$penjualanEdit = Permission::where('name', 'penjualan.edit')->first();

// Set Penjualan sebagai child dari Transaksi
if ($transaksi && $penjualan) {
    $penjualan->update(['parent_id' => $transaksi->id]);
}

// Set sub-sub menus sebagai children dari Penjualan
if ($penjualan && $penjualanCreate) {
    $penjualanCreate->update(['parent_id' => $penjualan->id]);
}
if ($penjualan && $penjualanEdit) {
    $penjualanEdit->update(['parent_id' => $penjualan->id]);
}</code></pre>

    <h2>Tips dan Best Practices</h2>
    <ul>
        <li>Gunakan nama permission yang konsisten dengan format: <code>module.action</code></li>
        <li>Atur urutan menu dengan field <code>order</code> untuk tampilan yang terorganisir</li>
        <li>Pastikan untuk menjalankan seeder setelah mengubah permission</li>
        <li>Assign permission ke role yang sesuai di seeder</li>
        <li>Gunakan icon yang relevan untuk setiap menu</li>
    </ul>

    <h2>Troubleshooting</h2>
    <h3>Menu tidak muncul di headbar?</h3>
    <ul>
        <li>Pastikan user login memiliki permission untuk menu tersebut</li>
        <li>Cek apakah parent_id sudah diatur dengan benar</li>
        <li>Verifikasi bahwa menu_name tidak null</li>
        <li>Jalankan ulang seeder: <code>php artisan db:seed --class=PermissionSeeder</code></li>
    </ul>

    <h3>Dropdown tidak berfungsi?</h3>
    <ul>
        <li>Pastikan Bootstrap dan jQuery sudah terload</li>
        <li>Cek console browser untuk error JavaScript</li>
        <li>Verifikasi class dropdown sudah benar</li>
    </ul>

    <h2>Kesimpulan</h2>
    <p>Sistem Role Management dengan struktur menu hierarki 3 level memberikan fleksibilitas dalam mengorganisir menu aplikasi. Dengan mengikuti panduan ini, Anda dapat dengan mudah menambahkan dan mengelola menu sesuai kebutuhan aplikasi Anda.</p>

    <p style="margin-top: 50px; text-align: center; color: #7f8c8d;">
        <em>Dokumen ini dibuat secara otomatis oleh sistem Role Management</em>
    </p>
</body>
</html>

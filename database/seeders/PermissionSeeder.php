<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $permissions = [
            // Dashboard
            ['name' => 'dashboard.view', 'description' => 'View dashboard', 'menu_name' => 'Dashboard', 'route_name' => 'home', 'icon' => 'feather-home', 'parent_id' => null, 'order' => 1],
            
            // Transaksi Menu (Level 1)
            ['name' => 'transaksi.view', 'description' => 'View transaksi menu', 'menu_name' => 'Transaksi', 'route_name' => null, 'icon' => 'feather-shopping-cart', 'parent_id' => null, 'order' => 2],
            
            // Penjualan Sub Menu (Level 2)
            ['name' => 'penjualan.view', 'description' => 'View penjualan menu', 'menu_name' => 'Penjualan', 'route_name' => null, 'icon' => 'feather-dollar-sign', 'parent_id' => null, 'order' => 0],
            
            // Penjualan Sub-Sub Menu (Level 3)
            ['name' => 'penjualan.create', 'description' => 'Create penjualan', 'menu_name' => 'Penjualan Create', 'route_name' => null, 'icon' => 'feather-plus', 'parent_id' => null, 'order' => 0],
            ['name' => 'penjualan.edit', 'description' => 'Edit penjualan', 'menu_name' => 'Penjualan Edit', 'route_name' => null, 'icon' => 'feather-edit', 'parent_id' => null, 'order' => 0],
            ['name' => 'penjualan.delete', 'description' => 'Delete penjualan', 'menu_name' => 'Penjualan Delete', 'route_name' => null, 'icon' => 'feather-trash', 'parent_id' => null, 'order' => 0],
            
            // Pembelian Sub Menu (Level 2)
            ['name' => 'pembelian.view', 'description' => 'View pembelian menu', 'menu_name' => 'Pembelian', 'route_name' => null, 'icon' => 'feather-shopping-bag', 'parent_id' => null, 'order' => 0],
            
            // Pembelian Sub-Sub Menu (Level 3)
            ['name' => 'pembelian.create', 'description' => 'Create pembelian', 'menu_name' => 'Pembelian Create', 'route_name' => null, 'icon' => 'feather-plus', 'parent_id' => null, 'order' => 0],
            ['name' => 'pembelian.edit', 'description' => 'Edit pembelian', 'menu_name' => 'Pembelian Edit', 'route_name' => null, 'icon' => 'feather-edit', 'parent_id' => null, 'order' => 0],
            
            // Master Data
            ['name' => 'master_data.view', 'description' => 'View master data menu', 'menu_name' => 'Master Data', 'route_name' => null, 'icon' => 'feather-briefcase', 'parent_id' => null, 'order' => 3],
            ['name' => 'jenis_obat.view', 'description' => 'View jenis obat', 'menu_name' => 'Jenis Obat', 'route_name' => 'jenis-obat.index', 'icon' => 'fas fa-clipboard-list', 'parent_id' => null, 'order' => 4],
            
            // User Management
            ['name' => 'user.view', 'description' => 'View user management', 'menu_name' => 'User', 'route_name' => 'register', 'icon' => 'feather-users', 'parent_id' => null, 'order' => 5],
            
            // Role Management
            ['name' => 'role.view', 'description' => 'View roles', 'menu_name' => 'Role Management', 'route_name' => 'roles.index', 'icon' => 'feather-shield', 'parent_id' => null, 'order' => 6],
            ['name' => 'role.create', 'description' => 'Create role', 'menu_name' => null, 'route_name' => 'roles.create', 'icon' => null, 'parent_id' => null, 'order' => 0],
            ['name' => 'role.edit', 'description' => 'Edit role', 'menu_name' => null, 'route_name' => 'roles.edit', 'icon' => null, 'parent_id' => null, 'order' => 0],
            ['name' => 'role.delete', 'description' => 'Delete role', 'menu_name' => null, 'route_name' => null, 'icon' => null, 'parent_id' => null, 'order' => 0],
            
            // Permission Management
            ['name' => 'permission.view', 'description' => 'View permissions', 'menu_name' => 'Permission Management', 'route_name' => 'permissions.index', 'icon' => 'feather-lock', 'parent_id' => null, 'order' => 7],
            ['name' => 'permission.create', 'description' => 'Create permission', 'menu_name' => null, 'route_name' => 'permissions.create', 'icon' => null, 'parent_id' => null, 'order' => 0],
            ['name' => 'permission.edit', 'description' => 'Edit permission', 'menu_name' => null, 'route_name' => 'permissions.edit', 'icon' => null, 'parent_id' => null, 'order' => 0],
            ['name' => 'permission.delete', 'description' => 'Delete permission', 'menu_name' => null, 'route_name' => null, 'icon' => null, 'parent_id' => null, 'order' => 0],
        ];

        foreach ($permissions as $permission) {
            $createdPermission = Permission::firstOrCreate(
                ['name' => $permission['name']],
                [
                    'description' => $permission['description'],
                    'menu_name' => $permission['menu_name'],
                    'route_name' => $permission['route_name'],
                    'icon' => $permission['icon'],
                    'parent_id' => $permission['parent_id'],
                    'order' => $permission['order'],
                ]
            );
        }

        // Set parent relationships after creating all permissions
        $transaksi = Permission::where('name', 'transaksi.view')->first();
        $penjualan = Permission::where('name', 'penjualan.view')->first();
        $pembelian = Permission::where('name', 'pembelian.view')->first();
        
        // Set Penjualan as child of Transaksi
        if ($transaksi && $penjualan) {
            $penjualan->update(['parent_id' => $transaksi->id]);
        }
        
        // Set Pembelian as child of Transaksi
        if ($transaksi && $pembelian) {
            $pembelian->update(['parent_id' => $transaksi->id]);
        }
        
        // Set Penjualan sub-sub menus as children of Penjualan
        $penjualanCreate = Permission::where('name', 'penjualan.create')->first();
        $penjualanEdit = Permission::where('name', 'penjualan.edit')->first();
        $penjualanDelete = Permission::where('name', 'penjualan.delete')->first();
        
        if ($penjualan && $penjualanCreate) {
            $penjualanCreate->update(['parent_id' => $penjualan->id]);
        }
        if ($penjualan && $penjualanEdit) {
            $penjualanEdit->update(['parent_id' => $penjualan->id]);
        }
        if ($penjualan && $penjualanDelete) {
            $penjualanDelete->update(['parent_id' => $penjualan->id]);
        }
        
        // Set Pembelian sub-sub menus as children of Pembelian
        $pembelianCreate = Permission::where('name', 'pembelian.create')->first();
        $pembelianEdit = Permission::where('name', 'pembelian.edit')->first();
        
        if ($pembelian && $pembelianCreate) {
            $pembelianCreate->update(['parent_id' => $pembelian->id]);
        }
        if ($pembelian && $pembelianEdit) {
            $pembelianEdit->update(['parent_id' => $pembelian->id]);
        }

        // Assign permissions to roles
        $adminRole = Role::where('name', 'ADMIN')->first();
        $userRole = Role::where('name', 'USER')->first();
        $managerRole = Role::where('name', 'MANAGER')->first();

        if ($adminRole) {
            $adminRole->permissions()->sync(Permission::pluck('id'));
        }

        if ($userRole) {
            $userRole->permissions()->sync([
                Permission::where('name', 'dashboard.view')->first()->id,
                Permission::where('name', 'jenis_obat.view')->first()->id,
            ]);
        }

        if ($managerRole) {
            $managerRole->permissions()->sync([
                Permission::where('name', 'dashboard.view')->first()->id,
                Permission::where('name', 'master_data.view')->first()->id,
                Permission::where('name', 'jenis_obat.view')->first()->id,
                Permission::where('name', 'role.view')->first()->id,
            ]);
        }
    }
}

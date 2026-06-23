<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // \App\Models\User::factory(10)->create();

        $adminRole = \App\Models\Role::where('name', 'ADMIN')->first();
        if (!$adminRole) {
            $adminRole = \App\Models\Role::create([
                'name' => 'ADMIN',
                'description' => 'Administrator with full access'
            ]);
        }

        \App\Models\User::create([
            'name' => 'Admin',
            'email' => 'admin@gmail.com',
            'password' => Hash::make('admin'),
            'role_id' => $adminRole->id,
        ]);
    }
}

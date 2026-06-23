<?php

use App\Http\Controllers\KategoriProdukController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\TutorialController;
use App\Http\Controllers\UserController;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Validator;





Route::get('/login', function () {
    return view('auth.login');
})->name('login');
Route::post('/login', function (Request $request) {
    // PROSES LOGIN
    $credentials = $request->validate([
        'email' => 'required',
        'password' => 'required',
    ], [
        'email.required' => 'Username tidak boleh kosong',
        'password.required' => 'Password tidak boleh kosong',
    ]);

    if (Auth::attempt($credentials)) {
        // JIKA LOGIN BERHASIL
        $request->session()->regenerate();
        return redirect()->intended('/');
    }
    // JIKA LOGIN GAGAL
    return back()->with('error', 'Username atau Password Salah');
})->name('login');
// REGISTER
Route::middleware(['auth'])->group(function () {
    Route::get('/register', function () {
        return view('auth.register');
    })->name('register');
    Route::post('/register', function (Request $request) {
        // PROSES MEMBUAT AKUN USER
        $rules = [
            'email' => 'required|unique:users|email',
            'name' => 'required',
            'password' => 'required|confirmed|min:7',
            'password_confirmation' => 'required',
            'role_id' => 'required|exists:roles,id',
        ];
        $pesan = [
            'email.required' => 'Email Tidak Boleh Kosong',
            'email.unique' => 'Email Sudah Terdaftar',
            'email.email' => 'Email tidak valid',
            'name.required' => 'Nama Tidak Boleh Kosong',
            'password.required' => 'Password Tidak Boleh Kosong',
            'password.confirmed' => 'Password Tidak Sesuai/Sama',
            'password.min' => 'Password Minimal 7 Karakter',
            'password_confirmation.required' => 'Konfirmasi Password Tidak Boleh Kosong',
            'role_id.required' => 'Role Tidak Boleh Kosong',
            'role_id.exists' => 'Role Tidak Valid',
        ];
        $validator = Validator::make($request->all(), $rules, $pesan);
        if ($validator->fails()) {
            return redirect()->back()->withErrors($validator->errors())->withInput($request->all());
        } else {
            $data = [
                'email' => $request->email,
                'name' => ucwords(strtolower($request->name)),
                'password' => bcrypt($request->password),
                'role_id' => $request->role_id,
            ];
            User::create($data);
            return redirect('/')->with('pesan', 'User Berhasil Ditambahkan');
        }
    });
    Route::get('/keluar', function (Request $request) {
        // LOGOUT
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login');
    });
    Route::middleware(['permission:kategori-produk.view'])->group(function () {
        Route::resource('/kategori-produk', KategoriProdukController::class);
        Route::get('/dataTablesKategoriProduk', [KategoriProdukController::class, 'dataTables']);
    });

    // User Management Routes
    Route::resource('/user', UserController::class)->except(['show']);
    Route::get('/dataTablesUser', [UserController::class, 'dataTables']);

    // Role Management Routes
    Route::middleware(['permission:role.view'])->group(function () {
        Route::resource('/roles', RoleController::class)->except(['show']);
    });

    // Permission Management Routes
    Route::middleware(['permission:permission.view'])->group(function () {
        Route::resource('/permissions', PermissionController::class)->except(['show']);
    });

    Route::get('/', function () {
        return view('index', ['title' => 'Welcome ' . auth()->user()->name]);
    })->name('home');
    Route::get('/home', function () {
        return view('index', ['title' => 'Welcome ' . auth()->user()->name]);
    })->name('home.alias');

    // Tutorial PDF Download
    Route::get('/tutorial/download', [TutorialController::class, 'downloadTutorial'])->name('tutorial.download');
});

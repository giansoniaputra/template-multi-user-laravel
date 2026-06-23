<?php

namespace App\Http\Controllers;

use App\Models\KategoriProduk;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Yajra\DataTables\Facades\DataTables;

class KategoriProdukController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $data = [
            'title' => 'KATEGORI PRODUK',
        ];

        return view('fitur.kategori-produk.index', $data);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $rules = [
            'name' => 'required',
        ];
        $pesan = [
            'name.required' => 'Nama kategori produk tidak boleh kosong',
        ];
        $validator = Validator::make($request->all(), $rules, $pesan);
        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()])->setStatusCode(400);
        } else {
            $data = [
                'name' => $request->name,
            ];
            KategoriProduk::create($data);

            return response()->json(['success' => 'Kategori produk berhasil ditambahkan!']);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(KategoriProduk $kategoriProduk)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(KategoriProduk $kategoriProduk)
    {
        return response()->json(['data' => $kategoriProduk]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, KategoriProduk $kategoriProduk)
    {
        $rules = [
            'name' => 'required',
        ];
        $pesan = [
            'name.required' => 'Nama kategori produk tidak boleh kosong',
        ];
        $validator = Validator::make($request->all(), $rules, $pesan);
        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()])->setStatusCode(400);
        } else {
            $data = [
                'name' => $request->name,
            ];
            KategoriProduk::where('id', $kategoriProduk->id)->update($data);

            return response()->json(['success' => 'Kategori produk berhasil diubah']);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(KategoriProduk $kategoriProduk)
    {
        KategoriProduk::destroy($kategoriProduk->id);

        return response()->json(['success' => 'Kategori produk berhasil dihapus']);
    }

    public function dataTables(Request $request)
    {
        $query = KategoriProduk::all();

        return DataTables::of($query)->addColumn('action', function ($row) {
            $actionBtn =
                '
    <button class="btn btn-rounded btn-sm btn-warning text-dark edit-button" title="Edit Data" data-id="'.$row->id.'"><i class="fas fa-edit"></i></button>
    <button class="btn btn-rounded btn-sm btn-danger text-white delete-button" title="Hapus Data" data-id="'.$row->id.'" data-token="'.csrf_token().'"><i class="fas fa-trash-alt"></i></button>';

            return $actionBtn;
        })->make(true);
    }
}

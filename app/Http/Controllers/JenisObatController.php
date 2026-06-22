<?php

namespace App\Http\Controllers;

use App\Models\JenisObat;
use Illuminate\Http\Request;
use Yajra\DataTables\Facades\DataTables;
use Illuminate\Support\Facades\Validator;

class JenisObatController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $data = [
            'title' => 'JENIS OBAT'
        ];
        return view('fitur.jenis-obat.index', $data);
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
            'jenis_obat' => 'required',
        ];
        $pesan = [
            'jenis_obat.required' => 'Jenis obat tidak boleh kosong',
        ];
        $validator = Validator::make($request->all(), $rules, $pesan);
        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()])->setStatusCode(400);
        } else {
            $data = [
                'jenis_obat' => $request->jenis_obat
            ];
            JenisObat::create($data);
            return response()->json(['success' => "Jenis obat berhasil ditambahkan!"]);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(JenisObat $jenisObat)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(JenisObat $jenisObat)
    {
        return response()->json(['data' => $jenisObat]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, JenisObat $jenisObat)
    {
        $rules = [
            'jenis_obat' => 'required',
        ];
        $pesan = [
            'jenis_obat.required' => 'Jenis obat tidak boleh kosong',
        ];
        $validator = Validator::make($request->all(), $rules, $pesan);
        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()])->setStatusCode(400);
        } else {
            $data = [
                'jenis_obat' => $request->jenis_obat
            ];
            JenisObat::where('id', $jenisObat->id)->update($data);
            return response()->json(['success' => "Jenis obat berhasil diubah"]);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(JenisObat $jenisObat)
    {
        JenisObat::destroy($jenisObat->id);
        return response()->json(['success' => "Jenis obat berhasil dihapus"]);
    }

    public function dataTables(Request $request)
    {
        $query = JenisObat::all();
        return DataTables::of($query)->addColumn('action', function ($row) {
            $actionBtn =
                '
    <button class="btn btn-rounded btn-sm btn-warning text-dark edit-button" title="Edit Data" data-id="' . $row->id . '"><i class="fas fa-edit"></i></button>
    <button class="btn btn-rounded btn-sm btn-danger text-white delete-button" title="Hapus Data" data-id="' . $row->id . '" data-token="' . csrf_token() . '"><i class="fas fa-trash-alt"></i></button>';
            return $actionBtn;
        })->make(true);
    }
}

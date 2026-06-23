<?php

use App\Models\Keuntungan;
use App\Models\KeuntunganResep;
use App\Models\ManajemenStok;
use App\Models\Permission;
use Illuminate\Support\Carbon;


function tanggal_hari($tanggal, $cetak_hari = false)
{
    $hari = array(
        1 =>    'Senin',
        'Selasa',
        'Rabu',
        'Kamis',
        'Jumat',
        'Sabtu',
        'Minggu'
    );

    $bulan = array(
        1 =>   'Januari',
        'Februari',
        'Maret',
        'April',
        'Mei',
        'Juni',
        'Juli',
        'Agustus',
        'September',
        'Oktober',
        'November',
        'Desember'
    );
    $split       = explode('-', $tanggal);
    $tgl_indo = $split[2] . ' ' . $bulan[(int)$split[1]] . ' ' . $split[0];

    if ($cetak_hari) {
        $num = date('N', strtotime($tanggal));
        return $hari[$num] . ', ' . $tgl_indo;
    }
    return $tgl_indo;
}

function rupiah($angka, $saparator = ',')
{
    return "Rp. " . number_format($angka, 0, '.', $saparator);
}
function rupiah2($angka, $saparator = ',')
{
    return "Rp. " . number_format($angka, 2, '.', $saparator);
}

function curdate()
{
    return date('Y-m-d', strtotime(Carbon::now()));
}

function get_parent_permissions($parent)
{
    return Permission::where('parent_id', $parent)->get();
}
function first_parent_permissions($parent)
{
    return Permission::where('id', $parent)->first();
}

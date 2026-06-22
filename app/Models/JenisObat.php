<?php

namespace App\Models;

use App\Models\Obat;
use Illuminate\Database\Eloquent\Model;

class JenisObat extends Model
{
    protected $guarded = ['id'];

    public function obat()
    {
        return $this->HasMany(Obat::class);
    }
}

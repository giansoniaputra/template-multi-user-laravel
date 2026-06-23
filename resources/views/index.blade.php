@extends('layouts.main')
@section('container')
<div class="row">
    <div class="col-sm-12">
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">MENU</h3>
            </div>
            <div class="card-body">
                <h3 class="card-title">Obat dan Stok</h3>
                <div class="row">
                    <div class="col-sm-3">
                        <a href="/obat">
                            <div class="card text-white bg-info" style="cursor: pointer">
                                <div class="card-body">
                                    <blockquote class="card-bodyquote mb-0">
                                        <h3 class="card-title text-white">OBAT</h3>

                                    </blockquote>
                                </div>
                            </div>
                        </a>
                    </div>
                    <div class="col-sm-3">
                        <a href="/kategori-produk">
                            <div class="card text-white bg-info" style="cursor: pointer">
                                <div class="card-body">
                                    <blockquote class="card-bodyquote mb-0">
                                        <h3 class="card-title text-white">KATEGORI PRODUK</h3>

                                    </blockquote>
                                </div>
                            </div>
                        </a>
                    </div>
                    <div class="col-sm-3">
                        <a href="/supplier">
                            <div class="card text-white bg-info" style="cursor: pointer">
                                <div class="card-body">
                                    <blockquote class="card-bodyquote mb-0">
                                        <h3 class="card-title text-white">SUPPLIER</h3>

                                    </blockquote>
                                </div>
                            </div>
                        </a>
                    </div>
                    <div class="col-sm-3">
                        <a href="/manajemen-stok">
                            <div class="card text-white bg-info" style="cursor: pointer">
                                <div class="card-body">
                                    <blockquote class="card-bodyquote mb-0">
                                        <h3 class="card-title text-white">MANAJEMEN STOK</h3>
                                    </blockquote>
                                </div>
                            </div>
                        </a>
                    </div>
                    <div class="col-sm-3">
                        <a href="/history-stok">
                            <div class="card text-white bg-info" style="cursor: pointer">
                                <div class="card-body">
                                    <blockquote class="card-bodyquote mb-0">
                                        <h3 class="card-title text-white">HISTORY KEGIATAN</h3>
                                    </blockquote>
                                </div>
                            </div>
                        </a>
                    </div>
                    <div class="col-sm-3">
                        <a href="/stok-opname">
                            <div class="card text-white bg-info" style="cursor: pointer">
                                <div class="card-body">
                                    <blockquote class="card-bodyquote mb-0">
                                        <h3 class="card-title text-white">STOK OPNAME</h3>
                                    </blockquote>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
                <h3 class="card-title">Penjualan dan Pembelian</h3>
                <div class="row">
                    <div class="col-sm-3">
                        <a href="/penjualan">
                            <div class="card text-white bg-info" style="cursor: pointer">
                                <div class="card-body">
                                    <blockquote class="card-bodyquote mb-0">
                                        <h3 class="card-title text-white">PENJUALAN</h3>

                                    </blockquote>
                                </div>
                            </div>
                        </a>
                    </div>
                    <div class="col-sm-3">
                        <a href="/pembelian">
                            <div class="card text-white bg-info" style="cursor: pointer">
                                <div class="card-body">
                                    <blockquote class="card-bodyquote mb-0">
                                        <h3 class="card-title text-white">PEMBELIAN</h3>
                                    </blockquote>
                                </div>
                            </div>
                        </a>
                    </div>
                    <div class="col-sm-3">
                        <a href="/resep">
                            <div class="card text-white bg-info" style="cursor: pointer">
                                <div class="card-body">
                                    <blockquote class="card-bodyquote mb-0">
                                        <h3 class="card-title text-white">PENEBUSAN RESEP</h3>
                                    </blockquote>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection

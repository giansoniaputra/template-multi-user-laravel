@extends('layouts.main')
@section('container')
<div class="row">
    <div class="col-sm-12">
        <div class="card">
            <div class="card-body">
                <div class="row">
                    <div class="col-12">
                        <div class="card">
                            <div class="card-header">
                                <div class="row d-flex justify-content-between">
                                    <h4 class="card-title">Daftar User</h4>
                                    <button type="button" class="btn btn-info btn-sm waves-effect waves-light" id="btn-add-data">Tambah</button>
                                </div>
                            </div>
                            <div class="card-body">
                                <table id="table-user" class="table table-striped dt-responsive nowrap">
                                    <thead>
                                        <tr>
                                            <th>No</th>
                                            <th>Nama</th>
                                            <th>Email</th>
                                            <th>Role</th>
                                            <th>Option</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                    </tbody>
                                </table>
                            </div> <!-- end card body-->
                        </div> <!-- end card -->
                    </div><!-- end col-->
                </div>
            </div>
        </div>
    </div>
</div>
@include('fitur.user.modal')
@endsection
@section('js_after')
@include('script-included.datatables')
<script src="/assets/page-script/user.js"></script>
@endsection

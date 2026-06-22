@extends('layouts.main')
@section('container')
<div class="row">
    <div class="col-sm-12">
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Role Details</h3>
                <a href="{{ route('roles.index') }}" class="btn btn-secondary btn-sm float-right">Back</a>
            </div>
            <div class="card-body">
                <div class="form-group">
                    <label>ID:</label>
                    <p>{{ $role->id }}</p>
                </div>
                <div class="form-group">
                    <label>Name:</label>
                    <p>{{ $role->name }}</p>
                </div>
                <div class="form-group">
                    <label>Description:</label>
                    <p>{{ $role->description }}</p>
                </div>
                <div class="form-group">
                    <label>Permissions:</label>
                    <div>
                        @foreach($role->permissions as $permission)
                            <span class="badge badge-info">{{ $permission->name }}</span>
                        @endforeach
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection

@extends('layouts.main')
@section('container')
<div class="row">
    <div class="col-sm-12">
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Permission Details</h3>
                <a href="{{ route('permissions.index') }}" class="btn btn-secondary btn-sm float-right">Back</a>
            </div>
            <div class="card-body">
                <div class="form-group">
                    <label>ID:</label>
                    <p>{{ $permission->id }}</p>
                </div>
                <div class="form-group">
                    <label>Name:</label>
                    <p>{{ $permission->name }}</p>
                </div>
                <div class="form-group">
                    <label>Description:</label>
                    <p>{{ $permission->description }}</p>
                </div>
                <div class="form-group">
                    <label>Menu Name:</label>
                    <p>{{ $permission->menu_name }}</p>
                </div>
                <div class="form-group">
                    <label>Route Name:</label>
                    <p>{{ $permission->route_name }}</p>
                </div>
                <div class="form-group">
                    <label>Icon:</label>
                    <p>{{ $permission->icon }}</p>
                </div>
                <div class="form-group">
                    <label>Order:</label>
                    <p>{{ $permission->order }}</p>
                </div>
                <div class="form-group">
                    <label>Roles:</label>
                    <div>
                        @foreach($permission->roles as $role)
                            <span class="badge badge-success">{{ $role->name }}</span>
                        @endforeach
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection

@extends('layouts.main')
@section('container')
<div class="row">
    <div class="col-sm-12">
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Permission Management</h3>
                @if(auth()->user()->hasPermission('permission.create'))
                <a href="{{ route('permissions.create') }}" class="btn btn-primary btn-sm float-right">Create Permission</a>
                @endif
            </div>
            <div class="card-body">
                <div class="table-responsive">
                    <table class="table table-striped table-bordered">
                        <thead>
                            <tr>
                                <th>No</th>
                                <th>Name</th>
                                <th>Description</th>
                                <th>Menu Name</th>
                                <th>Route Name</th>
                                <th>Icon</th>
                                <th>Order</th>
                                <th>Parent ID</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach($permissions as $permission)
                            <tr>
                                <td>{{ $loop->iteration }}</td>
                                <td>{{ $permission->name }}</td>
                                <td>{{ $permission->description }}</td>
                                <td>{{ $permission->menu_name }}</td>
                                <td>{{ $permission->route_name }}</td>
                                <td>{{ $permission->icon }}</td>
                                <td>{{ $permission->order }}</td>
                                <td>{{ first_parent_permissions($permission->parent_id)->menu_name ?? '' }}</td>
                                <td>
                                    @if(auth()->user()->hasPermission('permission.edit'))
                                    <a href="{{ route('permissions.edit', $permission->id) }}" class="btn btn-warning btn-sm">Edit</a>
                                    @endif
                                    @if(auth()->user()->hasPermission('permission.delete'))
                                    <form action="{{ route('permissions.destroy', $permission->id) }}" method="POST" style="display: inline;">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="btn btn-danger btn-sm" onclick="return confirm('Are you sure?')">Delete</button>
                                    </form>
                                    @endif
                                </td>
                            </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection

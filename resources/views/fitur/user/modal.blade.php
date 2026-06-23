<div class="modal fade show" id="modal-user" data-backdrop="static" data-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
    <div class="modal-dialog modal-md modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalCenterTitle"></h5>
                <button type="button" class="close waves-effect waves-light" id="btn-close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">×</span>
                </button>
            </div>
            <div class="modal-body">
                <form action="javascript:;" id="form-user">
                    @csrf
                    <div class="form-group">
                        <label for="name">Nama</label>&nbsp;<span class="text-danger">*</span>
                        <input type="text" name="name" id="name" class="form-control" placeholder="Masukan Nama">
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>&nbsp;<span class="text-danger">*</span>
                        <input type="email" name="email" id="email" class="form-control" placeholder="Masukan Email">
                    </div>
                    <div class="form-group">
                        <label for="password">Password</label>&nbsp;<span class="text-danger">*</span>
                        <input type="password" name="password" id="password" class="form-control" placeholder="Masukan Password">
                        <small class="text-muted" id="password-hint">Kosongkan jika tidak ingin mengubah password</small>
                    </div>
                    <div class="form-group">
                        <label for="role_id">Role</label>&nbsp;<span class="text-danger">*</span>
                        <select name="role_id" id="role_id" class="form-control">
                            <option value="">Pilih Role</option>
                            @foreach($roles as $role)
                            <option value="{{ $role->id }}">{{ $role->name }}</option>
                            @endforeach
                        </select>
                    </div>
                </form>
            </div>
            <div class="modal-footer" id="btn-action">
            </div>
        </div>
    </div>
</div>

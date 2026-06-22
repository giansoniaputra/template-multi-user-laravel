<div class="modal fade show" id="modal-jenis-obat" data-backdrop="static" data-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
    <div class="modal-dialog modal-md modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalCenterTitle"></h5>
                <button type="button" class="close waves-effect waves-light" id="btn-close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">×</span>
                </button>
            </div>
            <div class="modal-body">
                <form action="javascript:;" id="form-jenis-obat">
                    @csrf
                    <div class="form-group">
                        <label for="jenis_obat">Jenis Obat</label>&nbsp;<span class="text-danger">*</span>
                        <input type="text" name="jenis_obat" id="jenis_obat" class="form-control" placeholder="Masukan Jenis Obat">
                    </div>
                </form>
            </div>
            <div class="modal-footer" id="btn-action">
            </div>
        </div>
    </div>
</div>

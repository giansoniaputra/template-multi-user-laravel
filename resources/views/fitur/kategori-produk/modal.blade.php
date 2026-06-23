<div class="modal fade show" id="modal-kategori-produk" data-backdrop="static" data-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
    <div class="modal-dialog modal-md modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalCenterTitle"></h5>
                <button type="button" class="close waves-effect waves-light" id="btn-close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">×</span>
                </button>
            </div>
            <div class="modal-body">
                <form action="javascript:;" id="form-kategori-produk">
                    @csrf
                    <div class="form-group">
                        <label for="name">Nama Kategori Produk</label>&nbsp;<span class="text-danger">*</span>
                        <input type="text" name="name" id="name" class="form-control" placeholder="Masukan Nama Kategori Produk">
                    </div>
                </form>
            </div>
            <div class="modal-footer" id="btn-action">
            </div>
        </div>
    </div>
</div>

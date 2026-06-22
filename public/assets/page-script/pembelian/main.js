$(document).ready(function () {
    renderFileProgress("/pembelian-index", "#render-element");
    // renderFileProgress("/pembelian/create", "#render-element");

    // KETIKA TAMBAH TRANSAKSI DI KLIK
    $("#render-element").on("click", "#btn-add-data", function () {
        NProgress.start()
        $.ajax({
            url: "/cek-keranjang",
            type: "GET",
            dataType: 'json',
            success: function (response) {
                NProgress.done()
                if (response.jumlah > 0) {
                    const swalWithBootstrapButtons = Swal.mixin({
                        customClass: {
                            confirmButton: "btn btn-success",
                            cancelButton: "btn btn-danger"
                        },
                        buttonsStyling: false
                    });
                    swalWithBootstrapButtons.fire({
                        title: "Proses Transaksi Sebelumnya yang Belum Selesai!",
                        text: "Pilih lanjut untuk melanjutkan atau batalkan untuk membatalkan!",
                        icon: "warning",
                        showCancelButton: true,
                        confirmButtonText: "Ya, Lanjut!",
                        cancelButtonText: "Batalkan!",
                        reverseButtons: true
                    }).then((result) => {
                        if (result.isConfirmed) {
                            renderFileProgress("/pembelian/create", "#render-element");
                        } else if (
                            /* Read more about handling dismissals below */
                            result.dismiss === Swal.DismissReason.cancel
                        ) {
                            renderFileProgress("/pembelian/create", "#render-element", { hapus: true });
                        }
                    });
                } else {
                    renderFileProgress("/pembelian/create", "#render-element");
                }
            }
        });
    })


});

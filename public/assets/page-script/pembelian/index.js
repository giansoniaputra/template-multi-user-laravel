$(document).ready(function () {
    let table = $("#table-pembelian").DataTable({
        responsive: true,
        responsive: !0,
        processing: true,
        lengthChange: false,
        language: {
            "paginate": {
                "previous": "<i class='mdi mdi-chevron-left'>",
                "next": "<i class='mdi mdi-chevron-right'>"
            }
        },
        drawCallback: function () {
            $('.dataTables_paginate > .pagination').addClass('pagination-rounded');
        },
        autoWidth: false,
        serverSide: true,
        ajax: {
            url: "/dataTablesPembelian",
            type: "GET",
            data: (data) => {
                data.supplier_id = $("#filter-supplier").val()
                data.filter = $("#filter-pembelian").val()
                data.tanggal_awal = $("#tanggal-awal").val()
                data.tanggal_akhir = $("#tanggal-akhir").val()
            }
        },
        columns: [{
            data: null,
            orderable: false,
            render: function (data, type, row, meta) {
                var pageInfo = $("#table-pembelian").DataTable().page.info();
                var index = meta.row + pageInfo.start + 1;
                return index;
            },
        }, {
            data: "tanggal_pembelian",
        },
        {
            data: null,
            render: (data) => {
                return (data.jenis_bayar == 1) ? 'KREDIT' : 'DEBIT'
            }
        },
        {
            data: null,
            render: (data) => {
                return data.nama_supplier
            },
        }, {
            data: null,
            render: (data) => {
                if (data.is_retur_pembelian == 0) {
                    return '<span class="btn btn-success btn-sm btn-rounded">Pembelian Sukses</span>'
                } else {
                    return '<span class="btn btn-secondary btn-sm btn-rounded">Pembelian Diretur</span>'
                }
            },
        }, {
            data: null,
            render: (data) => {
                if (data.jenis_bayar == 1) {
                    if (data.status == 0) {
                        return '<span class="btn btn-warning btn-sm btn-rounded">Belum Lunas</span>'
                    } else {
                        return '<span class="btn btn-success btn-sm btn-rounded">Lunas</span>'
                    }
                } else {
                    return '-'
                }
            },
        }, {
            data: "action",
            orderable: true,
            searchable: true,
        },],
        columnDefs: [{
            targets: [4, 5, 6], // index kolom atau sel yang ingin diatur
            className: "text-center", // kelas CSS untuk memposisikan isi ke tengah
        }, {
            searchable: false,
            orderable: false,
            targets: 0, // Kolom nomor, dimulai dari 0
        },],
    });

    // SHOW DETAIL TRANSAKSI
    $("#table-pembelian").on("click", ".detail-button", function () {
        let id = $(this).data("id");
        renderFileProgress(`/pembelian/${id}`, "#render-element");
    })

    //HAPUS DATA
    $("#table-pembelian").on("click", ".delete-button", function () {
        let id = $(this).attr("data-id");
        let token = $(this).attr("data-token");
        Swal.fire({
            title: "Apakah Kamu Yakin?",
            text: "Kamu akan menghapus data transaksi pembelian! stok akan otomatis dikurangi",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Hapus!",
        }).then((result) => {
            if (result.isConfirmed) {
                $.ajax({
                    data: {
                        _method: "DELETE",
                        _token: token,
                    },
                    url: "/pembelian/" + id,
                    type: "POST",
                    dataType: "json",
                    success: function (response) {
                        table.ajax.reload();
                        webalerts.createAlert("success", response.success, 2000);
                    },
                });
            }
        });
    });

    $("#table-pembelian").on("click", ".edit-button", function () {
        let id = $(this).data("id");
        renderFileProgress("/pembelian/" + id + "/edit", "#render-element")
    })

    $("#filter-pembelian").on("change", function () {
        let val = $(this).val();
        if (val == "SELECTED TANGGAL") {
            $("#tanggal-awal").parent().removeClass("d-none")
            $("#tanggal-akhir").parent().removeClass("d-none")
        } else {
            $("#tanggal-awal").parent().addClass("d-none")
            $("#tanggal-akhir").parent().addClass("d-none")
        }
        table.ajax.reload()
    })

    $("#filter-supplier").select2();
    $("#filter-supplier").on("change", function () {
        table.ajax.reload()
    })

    $("#tanggal-awal").on("change", function () {
        table.ajax.reload()
    })
    $("#tanggal-akhir").on("change", function () {
        table.ajax.reload()
    })

    // CETAK PEMBELIAN PDF
    $("#download-pdf-pembelian").on("click", function () {
        let button = $(this);
        $(button).attr("disabled", "true");
        let formdata = $('form[id="form-cetak-pembelian"]').serialize();
        $.ajax({
            data: formdata,
            url: "/cetak-pdf-pembelian",
            type: "GET",
            xhrFields: {
                responseType: 'blob' // Important for handling binary data (like PDFs)
            },
            success: function (response, status, xhr) {
                $(button).removeAttr("disabled");

                let filename = "";
                let disposition = xhr.getResponseHeader('Content-Disposition');
                if (disposition && disposition.indexOf('attachment') !== -1) {
                    let filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
                    let matches = filenameRegex.exec(disposition);
                    if (matches != null && matches[1]) filename = matches[1].replace(/['"]/g, '');
                }

                let linkElement = document.createElement('a');
                let blob = new Blob([response], { type: 'application/pdf' });
                let url = window.URL.createObjectURL(blob);

                linkElement.href = url;
                linkElement.download = filename || 'Laporan_pembelian.pdf';
                linkElement.click();

                window.URL.revokeObjectURL(url); // Clean up the URL object
            },
            error: function (xhr, status, error) {
                $(button).removeAttr("disabled");
                if (xhr.status == 400) {
                    let errors = xhr.responseJSON.errors;
                    displayErrors(errors);
                }
            }
        });
    });

});

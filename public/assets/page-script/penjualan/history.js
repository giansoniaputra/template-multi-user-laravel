$(document).ready(function () {
    let table = $("#table-history-penjualan").DataTable({
        responsive: true,
        responsive: !0,
        language: {
            paginate: {
                previous: "<i class='ri-arrow-left-s-line'>",
                next: "<i class='ri-arrow-right-s-line'>",
            },
        },
        drawCallback: function () {
            $(".dataTables_paginate > .pagination").addClass(
                "pagination-rounded"
            );
        },
        autoWidth: false,
        serverSide: true,
        ajax: {
            url: "/dataTablesHistoryPenjualan",
            type: "GET",
            data: (data) => {
                data.filter_penjualan = $("#filter-penjualan").val()
                data.tanggal_awal = $("#tanggal-awal").val()
                data.tanggal_akhir = $("#tanggal-akhir").val()
            }
        },
        columns: [
            {
                data: null,
                orderable: false,
                render: function (data, type, row, meta) {
                    var pageInfo = $("#table-history-penjualan").DataTable().page.info();
                    var index = meta.row + pageInfo.start + 1;
                    return index;
                },
            },
            {
                data: "nama_pelanggan",
            },
            {
                data: "tanggal_transaksi",
            },
            {
                data: "total"
            },
            {
                data: null,
                render: (data) => {
                    if (data.is_retur == 0) {
                        return '<button class="btn btn-success btn-sm btn-rounded waves-effect waves-light">Terjual</button>'
                    } else {
                        return '<button class="btn btn-secondary btn-sm btn-rounded waves-effect waves-light">Diretur</button>'
                    }
                }
            },
            {
                data: "action",
                orderable: true,
                searchable: true,
            },
        ],
        columnDefs: [
            {
                targets: [5], // index kolom atau sel yang ingin diatur
                className: "text-center", // kelas CSS untuk memposisikan isi ke tengah
            },
            {
                searchable: false,
                orderable: false,
                targets: 0, // Kolom nomor, dimulai dari 0
            },
        ],
    });
    let table_retur = $("#table-retur").DataTable({
        responsive: true,
        responsive: !0,
        language: {
            paginate: {
                previous: "<i class='ri-arrow-left-s-line'>",
                next: "<i class='ri-arrow-right-s-line'>",
            },
        },
        drawCallback: function () {
            $(".dataTables_paginate > .pagination").addClass(
                "pagination-rounded"
            );
        },
        autoWidth: false,
        serverSide: true,
        ajax: {
            url: "/dataTablesReturPenjualan",
            type: "GET",
            data: (a) => {
                a.penjualan_id = $("#penjualan-id").val();
            }
        },
        columns: [
            {
                data: null,
                orderable: false,
                render: function (data, type, row, meta) {
                    var pageInfo = $("#table-retur").DataTable().page.info();
                    var index = meta.row + pageInfo.start + 1;
                    return index;
                },
            },
            {
                data: null,
                render: (data) => {
                    return data.obat.nama_obat
                }
            },
            {
                data: "jumlah",
            },
            {
                data: null,
                render: (data) => {
                    return rupiah(data.harga_jual, true)
                }
            },
            {
                data: "diskon"
            },
            {
                data: null,
                render: (data) => {
                    return rupiah((data.harga_jual - (data.harga_jual * (data.diskon / 100))) * data.jumlah, true)
                }
            },
            {
                data: null,
                render: (data) => {
                    if (data.status == 0) {
                        return `<span class="badge bg-secondary text-white" style="border-radius: 5px">Diretur</span>`
                    } else {
                        return `<span class="badge bg-success text-white" style="border-radius: 5px">Pemeblian Sukses</span>`
                    }
                }
            },
            {
                data: "action",
                orderable: true,
                searchable: true,
            },
        ],
        columnDefs: [
            {
                targets: [7], // index kolom atau sel yang ingin diatur
                className: "text-center", // kelas CSS untuk memposisikan isi ke tengah
            },
            {
                targets: [3, 5], // index kolom atau sel yang ingin diatur
                className: "text-right", // kelas CSS untuk memposisikan isi ke tengah
            },
            {
                searchable: false,
                orderable: false,
                targets: 0, // Kolom nomor, dimulai dari 0
            },
        ],
    });
    let table_detail = $("#table-detail-history").DataTable({
        responsive: true,
        responsive: !0,
        searching: false,
        lengthChange: false,
        language: {
            paginate: {
                previous: "<i class='ri-arrow-left-s-line'>",
                next: "<i class='ri-arrow-right-s-line'>",
            },
        },
        drawCallback: function () {
            $(".dataTables_paginate > .pagination").addClass(
                "pagination-rounded"
            );
        },
        autoWidth: false,
        serverSide: true,
        ajax: {
            url: "/dataTablesDetailPenjualan",
            type: "GET",
            data: (a) => {
                a.penjualan_id = $("#detail-id").val();
            }
        },
        columns: [
            {
                data: null,
                orderable: false,
                render: function (data, type, row, meta) {
                    var pageInfo = $("#table-retur").DataTable().page.info();
                    var index = meta.row + pageInfo.start + 1;
                    return index;
                },
            },
            {
                data: null,
                render: (data) => {
                    return data.obat.nama_obat
                }
            },
            {
                data: "jumlah",
            },
            {
                data: null,
                render: (data) => {
                    return rupiah(data.harga_jual, true)
                }
            },
            {
                data: "diskon"
            },
            {
                data: null,
                render: (data) => {
                    return rupiah((data.harga_jual - (data.harga_jual * (data.diskon / 100))) * data.jumlah, true)
                }
            },
        ],
        columnDefs: [
            {
                targets: [3, 5], // index kolom atau sel yang ingin diatur
                className: "text-right", // kelas CSS untuk memposisikan isi ke tengah
            },
            {
                searchable: false,
                orderable: false,
                targets: 0, // Kolom nomor, dimulai dari 0
            },
        ],
    });
    let keuntungan = (filter_penjualan, tanggal_awal, tanggal_akhir) => {
        $("#render-keuntungan").html("Memuat pendapatan...")
        $.ajax({
            data: {
                filter_penjualan: filter_penjualan,
                tanggal_awal: tanggal_awal,
                tanggal_akhir: tanggal_akhir
            },
            url: "/keuntungan-penjualan",
            type: "GET",
            dataType: 'json',
            success: function (response) {
                $("#render-keuntungan").html(response.total)
            }
        });
    }

    keuntungan($("#filter-penjualan").val(), $("#tanggal-awal").val(), $("#tanggal-akhir").val());

    // TAMPILKAN MODAL RETURN
    $("#table-history-penjualan").on("click", ".view-retur", function () {
        $("#penjualan-id").val("")
        let id = $(this).data("id");
        $("#penjualan-id").val(id)
        table_retur.ajax.reload()
        $("#btn-retur-all").html(`
            <button class="btn btn-secondary btn-sm" id="retur-button" data-id="${id}"><i class="fas fa-history"></i>&nbsp;Retur Semua</button>
            `)
        $("#modal-retur").modal("show");
    })
    // LIHAT DETAIL PENJUALAN
    $("#table-history-penjualan").on("click", ".view-detail", function () {
        $("#spinner2").html(loader2)
        $("#detail-id").val("")
        let id = $(this).data("id");
        $("#detail-id").val(id)
        table_detail.ajax.reload();
        $.ajax({
            data: { penjualan_id: id },
            url: "/total-detail-penualan",
            type: "GET",
            dataType: 'json',
            success: function (response) {
                $("#spinner2").html("")
                $("#detail-total").html(response.total)
                $("#modal-detail-history").modal("show")
            }
        });
    })
    // RETURN PER OBAT
    $("#table-retur").on("click", ".retur-penjualan", function () {
        let id = $(this).attr("data-id");
        Swal.fire({
            title: "Apakah Kamu Yakin?",
            text: "Kamu akan meretur transaksi obat ini!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Retur!",
        }).then((result) => {
            if (result.isConfirmed) {
                $.ajax({
                    data: {
                        _method: "PUT",
                        _token: csrfToken,
                    },
                    url: "/return-obat-penjualan/" + id,
                    type: "POST",
                    dataType: "json",
                    success: function (response) {
                        keuntungan($("#filter-penjualan").val(), $("#tanggal-awal").val(), $("#tanggal-akhir").val());
                        table.ajax.reload();
                        table_retur.ajax.reload()
                        webalerts.createAlert("success", response.success, 2000);
                    },
                });
            }
        });
    })
    // RETURN SEMUA OBAT DALAM TRANSAKSI
    $("#btn-retur-all").on("click", "#retur-button", function () {
        let id = $(this).attr("data-id");
        let token = $(this).attr("data-token");
        Swal.fire({
            title: "Apakah Kamu Yakin?",
            text: "Kamu akan meretur transaksi ini!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Retur!",
        }).then((result) => {
            if (result.isConfirmed) {
                $.ajax({
                    data: {
                        _method: "PUT",
                        _token: csrfToken,
                    },
                    url: "/return-penjualan/" + id,
                    type: "POST",
                    dataType: "json",
                    success: function (response) {
                        keuntungan($("#filter-penjualan").val(), $("#tanggal-awal").val(), $("#tanggal-akhir").val());
                        table.ajax.reload();
                        table_retur.ajax.reload()
                        webalerts.createAlert("success", response.success, 2000);
                    },
                });
            }
        });
    });

    let rupiah = (nominal, idr = false) => {
        if (idr == false) {
            return new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
                minimumFractionDigits: 0,
            })
                .format(nominal)
                .replace("Rp", "")
                .replace(/\./g, ",")
        } else {
            return new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
                minimumFractionDigits: 0,
            })
                .format(nominal)
                .replace(/\./g, ",")

        }
    }
    $("#table-pembelian").on("click", ".edit-button", function () {
        let id = $(this).data("id");
        renderFileProgress("/pembelian/" + id + "/edit", "#render-element")
    })

    $("#filter-penjualan").on("change", function () {
        let val = $(this).val();
        if (val == "SELECTED TANGGAL") {
            $("#tanggal-awal").parent().removeClass("d-none")
            $("#tanggal-akhir").parent().removeClass("d-none")
        } else {
            $("#tanggal-awal").parent().addClass("d-none")
            $("#tanggal-akhir").parent().addClass("d-none")
        }
        keuntungan($("#filter-penjualan").val(), $("#tanggal-awal").val(), $("#tanggal-akhir").val());
        table.ajax.reload()
    })

    $("#tanggal-awal").on("change", function () {
        table.ajax.reload()
        keuntungan($("#filter-penjualan").val(), $("#tanggal-awal").val(), $("#tanggal-akhir").val());
    })
    $("#tanggal-akhir").on("change", function () {
        table.ajax.reload()
        keuntungan($("#filter-penjualan").val(), $("#tanggal-awal").val(), $("#tanggal-akhir").val());
    })

    // CETAK penjualan PDF
    $("#download-pdf-penjualan").on("click", function () {
        let button = $(this);
        $(button).attr("disabled", "true");
        let formdata = $('form[id="form-cetak-penjualan"]').serialize();
        $.ajax({
            data: formdata,
            url: "/cetak-pdf-penjualan",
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
                linkElement.download = filename || 'Laporan_penjualan.pdf';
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

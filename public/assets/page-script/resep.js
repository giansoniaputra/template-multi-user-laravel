$(document).ready(function () {
    let table_resep = $("#table-resep").DataTable({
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
            url: "/dataTablesResep"
        },
        columns: [
            {
                data: null,
                orderable: false,
                render: function (data, type, row, meta) {
                    var pageInfo = $("#table-resep").DataTable().page.info();
                    var index = meta.row + pageInfo.start + 1;
                    return index;
                },
            },
            {
                data: "no_resep",
            },
            {
                data: "nama_dokter",
            },
            {
                data: "tanggal_pemeriksaan",
            },
            {
                data: "nama_pasien",
            },
            {
                data: "catatan",
            },
            {
                data: "action",
                orderable: true,
                searchable: true,
            },
        ],
        columnDefs: [
            {
                targets: [6], // index kolom atau sel yang ingin diatur
                className: "text-center", // kelas CSS untuk memposisikan isi ke tengah
            },
            {
                searchable: false,
                orderable: false,
                targets: 0, // Kolom nomor, dimulai dari 0
            },
        ],
    });
    let table_detail_resep = $("#table-detail-resep").DataTable({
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
            url: "/dataTablesDetailResep",
            type: "GET",
            data: (a) => {
                a.resep_id = $("#resep-id").val()
            }
        },
        columns: [
            {
                data: null,
                orderable: false,
                render: function (data, type, row, meta) {
                    var pageInfo = $("#table-detail-resep").DataTable().page.info();
                    var index = meta.row + pageInfo.start + 1;
                    return index;
                },
            },
            {
                data: null,
                render: (data) => {
                    return data.obat.kode_obat
                }
            },
            {
                data: null,
                render: (data) => {
                    return data.obat.nama_obat
                }
            },
            {
                data: "harga",
            },
            {
                data: "jumlah",
            },
            {
                data: null,
                render: (data) => {
                    return rupiah(data.harga_jual * data.jumlah, true)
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
                targets: [6], // index kolom atau sel yang ingin diatur
                className: "text-center", // kelas CSS untuk memposisikan isi ke tengah
            },
            {
                searchable: false,
                orderable: false,
                targets: 0, // Kolom nomor, dimulai dari 0
            },
        ],
    });

    $("#obat_id").select2({
        width: "60vw"
    });

    // BUTTON
    let button_add_resep = () => {
        return `<button class="btn btn-info btn-sm" id="btn-save-resep">Tambah Resep</button>`
    }
    let button_edit_resep = (id) => {
        return `
        <button class="btn btn-info btn-sm" id="btn-update-resep" data-id="${id}">Ubah Resep</button>
        <button class="btn btn-danger btn-sm" id="btn-cencel-resep">Batal</button>
        `
    }
    let button_add_detail = () => {
        return `<button class="btn btn-info btn-sm" id="btn-save-detail">Tambah</button>`
    }
    let button_edit_detail = (id, jumlah) => {
        return `
        <button class="btn btn-info btn-sm" id="btn-update-detail" data-id="${id}" data-jumlah="${jumlah}">Ubah</button>
        <button class="btn btn-danger btn-sm" id="btn-cencel-detail">Batal</button>
        `
    }
    // BUTTON
    $("#btn-action-resep").html(button_add_resep());
    //KETIKA TOMBOL SIMPAN RESEP DI KLIK
    $("#btn-action-resep").on("click", "#btn-save-resep", function () {
        NProgress.start()
        let button = $(this)
        $(button).attr("disabled", "true");
        let formdata = $('form[id="form-resep"]').serialize();
        $.ajax({
            data: formdata,
            url: "/resep",
            type: "POST",
            dataType: 'json',
            success: function (response) {
                NProgress.done()
                $(button).removeAttr("disabled");
                reset_resep();
                table_resep.ajax.reload()
                webalerts.createAlert("info", response.success, 2000);
            },
            error: function (xhr, status, error) {
                if (xhr.status == 400) {
                    NProgress.done()
                    $(button).removeAttr("disabled");
                    let errors = xhr.responseJSON.errors
                    displayErrors(errors)
                }
            }
        });
    })

    // AMBIL DATA RESEP
    $("#table-resep").on("click", ".edit-button", function () {
        NProgress.start()
        let id = $(this).data("id");
        $.ajax({
            url: "/resep/" + id + "/edit",
            type: "GET",
            dataType: 'json',
            success: function (response) {
                NProgress.done()
                let data = response.data
                $("#nama_dokter").val(data.nama_dokter)
                $("#tanggal_pemeriksaan").val(data.tanggal_pemeriksaan)
                $("#nama_pasien").val(data.nama_pasien)
                $("#catatan").val(data.catatan)
                $("#btn-action-resep").html(button_edit_resep(id))
            }
        });
    })
    // KETIKA TOMBOL BATAL DI KLIK
    $("#btn-action-resep").on("click", "#btn-cencel-resep", function () {
        $("#btn-action-resep").html(button_add_resep());
        reset_resep()
    })
    //UPDATE RESEP
    $("#btn-action-resep").on("click", "#btn-update-resep", function () {
        let id = $(this).data("id");
        let button = $(this)
        $(button).attr("disabled", "true");
        let formdata = $('form[id="form-resep"]').serialize();
        $.ajax({
            data: formdata + "&_method=PUT",
            url: "/resep/" + id,
            type: "POST",
            dataType: 'json',
            success: function (response) {
                $(button).removeAttr("disabled");
                reset_resep();
                $("#btn-action-resep").html(button_add_resep());
                table_resep.ajax.reload()
                webalerts.createAlert("info", response.success, 2000);
            },
            error: function (xhr, status, error) {
                if (xhr.status == 400) {
                    $(button).removeAttr("disabled");
                    let errors = xhr.responseJSON.errors
                    displayErrors(errors)
                }
            }
        });
    })

    // HAPUS DATA RESEP
    //HAPUS DATA
    $("#table-resep").on("click", ".delete-button", function () {
        let id = $(this).attr("data-id");
        let token = $(this).attr("data-token");
        Swal.fire({
            title: "Apakah Kamu Yakin?",
            text: "Kamu akan menghapus data resep!",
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
                    url: "/resep/" + id,
                    type: "POST",
                    dataType: "json",
                    success: function (response) {
                        table_resep.ajax.reload();
                        webalerts.createAlert("info", response.success, 2000);
                    },
                });
            }
        });
    });

    // DETAIL RESEP----------------------------------------------------------------------------------------------------------------------------
    let totalBelanja = (id) => {
        $.ajax({
            url: "/total-obat/" + id,
            type: "GET",
            dataType: 'json',
            success: function (response) {
                $("#total-detail").html(rupiah(response.total, true))
            }
        });
    }
    $("#table-resep").on("click", ".add-button", function () {
        $("#resep-id").val("");
        let id = $(this).data("id");
        totalBelanja(id)
        $("#resep-id").val(id);
        table_detail_resep.ajax.reload();
        $("#modal-detail-resep").modal('show')
        $("#btn-action-detail").html(button_add_detail())
    })

    $("#obat_id").on("change", function () {
        let id = $(this).val()
        renderFile('/render-harga2', '#input-harga', { obat_id: id })
    })

    // KETIKA TOMBOL TAMBAH DETAIL DI KLIK
    $("#modal-detail-resep").on('click', "#btn-save-detail", function () {
        $("#spinner2").html(loader2)
        let button = $(this)
        $(button).attr("disabled", "true");
        let stok = $("input[id='stok']").val()
        let formdata = $('form[id="form-detail-resep"]').serialize();
        $.ajax({
            data: formdata,
            url: "/detail-resep",
            type: "POST",
            dataType: 'json',
            success: function (response) {
                if (response.stok) {
                    $("#spinner2").html("")
                    $(button).removeAttr("disabled");
                    Swal.fire("Info!", response.stok, "info");
                    return
                }
                totalBelanja($("#resep-id").val())
                $("#spinner2").html("")
                $(button).removeAttr("disabled");
                reset_detail();
                $("#input-harga").html("");
                table_detail_resep.ajax.reload()
                webalerts.createAlert("info", response.success, 2000);
            },
            error: function (xhr, status, error) {
                if (xhr.status == 400) {
                    $("#spinner2").html("")
                    $(button).removeAttr("disabled");
                    let errors = xhr.responseJSON.errors
                    displayErrors(errors)
                }
            }
        });
    })

    // AMBIL DATA YANG AKAN DIEDIT
    $("#table-detail-resep").on("click", ".edit-button", function () {
        let id = $(this).data("id");
        $.ajax({
            url: "/detail-resep/" + id + "/edit",
            type: "GET",
            dataType: 'json',
            success: function (response) {
                let data = response.data
                $("#obat_id").val(data.obat_id).trigger("change");
                $("#harga_jual").val(rupiah(data.harga_jual));
                $("#jumlah").val(data.jumlah);
                $("#btn-action-detail").html(button_edit_detail(id, data.jumlah));
            }
        });
    })

    $("#btn-action-detail").on("click", "#btn-cencel-detail", function () {
        $("#btn-action-detail").html(button_add_detail());
        $("#input-harga").html("");
        reset_detail()
    })

    $("#btn-close").on("click", function () {
        reset_detail();
        $("#input-harga").html("");
    })

    // UPDATE DATA DETAIL RESEP
    $("#modal-detail-resep").on("click", "#btn-update-detail", function () {
        $("#spinner2").html(loader2)
        let id = $(this).data("id");
        let button = $(this)
        $(button).attr("disabled", "true");
        let curjumlah = $(this).data("jumlah")
        let stok = parseInt($("input[id='stok']").val())
        let formdata = $('form[id="form-detail-resep"]').serialize();
        $.ajax({
            data: formdata + "&_method=PUT",
            url: "/detail-resep/" + id,
            type: "POST",
            dataType: 'json',
            success: function (response) {
                if (response.stok) {
                    $("#spinner2").html("")
                    $(button).removeAttr("disabled");
                    Swal.fire("Info!", response.stok, "info");
                    return
                }
                totalBelanja($("#resep-id").val())
                $(button).removeAttr("disabled");
                $("#spinner2").html("")
                reset_detail();
                $("#input-harga").html("");
                $("#btn-action-detail").html(button_add_detail());
                table_detail_resep.ajax.reload()
                webalerts.createAlert("info", response.success, 2000);
            },
            error: function (xhr, status, error) {
                if (xhr.status == 400) {
                    $("#spinner2").html("")
                    $(button).removeAttr("disabled");
                    let errors = xhr.responseJSON.errors
                    displayErrors(errors)
                }
            }
        });

    })

    // HAPUS DETAIL
    //HAPUS DATA
    $("#table-detail-resep").on("click", ".delete-button", function () {
        let id = $(this).attr("data-id");
        let token = $(this).attr("data-token");
        Swal.fire({
            title: "Apakah Kamu Yakin?",
            text: "Kamu akan menghapus data guru!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Hapus!",
        }).then((result) => {
            if (result.isConfirmed) {
                $("#spinner2").html(loader2)
                $.ajax({
                    data: {
                        _method: "DELETE",
                        _token: token,
                    },
                    url: "/detail-resep/" + id,
                    type: "POST",
                    dataType: "json",
                    success: function (response) {
                        totalBelanja($("#resep-id").val())
                        $("#spinner2").html("")
                        reset_detail()
                        $("#input-harga").html("");
                        $("#btn-action-detail").html(button_add_detail());
                        table_detail_resep.ajax.reload();
                        webalerts.createAlert("info", response.success, 2000);
                    },
                });
            }
        });
    });


    //AKHIR DETAIL RESEP----------------------------------------------------------------------------------------------------------------------------
    // CETAK RESEP
    $("#cetak-resep").on("click", function () {
        let button = $(this)
        $(button).attr("disabled", "true");
        let id = $("#resep-id").val()
        $.ajax({
            url: "/cetak-resep/" + id,
            type: "GET",
            dataType: 'json',
            success: function (response) {
                $(button).removeAttr("disabled");
                webalerts.createAlert("success", response.success, 2000);
            },
            error: function (xhr, status, error) {
                $(button).removeAttr("disabled");
            }
        });
    })
    // ../CETAK RESEP
    //KOSONGKAN SEMUA INPUTAN
    function reset_resep() {
        let form = $("form[id='form-resep']").serializeArray();
        form.map((a) => {
            $(`#${a.name}`).val("");
        })
    }
    function reset_detail() {
        let form = $("form[id='form-detail-resep']").serializeArray();
        form.map((a) => {
            $(`#${a.name}`).val("");
        })
        $("#obat_id").val("").trigger("change");
    }

    //Hendler Error
    function displayErrors(errors) {
        // menghapus class 'is-invalid' dan pesan error sebelumnya
        $("input.form-control").removeClass("is-invalid");
        $("select.form-control").removeClass("is-invalid");
        $("div.invalid-feedback").remove();

        // menampilkan pesan error baru
        $.each(errors, function (field, messages) {
            let inputElement = $("input[name=" + field + "]");
            let selectElement = $("select[name=" + field + "]");
            let textAreaElement = $("textarea[name=" + field + "]");
            let feedbackElement = $(
                '<div class="invalid-feedback ml-2"></div>'
            );

            $("#btn-close").on("click", function () {
                inputElement.each(function () {
                    $(this).removeClass("is-invalid");
                });
                textAreaElement.each(function () {
                    $(this).removeClass("is-invalid");
                });
                selectElement.each(function () {
                    $(this).removeClass("is-invalid");
                });
            });

            $.each(messages, function (index, message) {
                feedbackElement.append(
                    $('<p class="p-0 m-0" style="font-style=:italic">' + message + "</p>")
                );
            });

            if (inputElement.length > 0) {
                inputElement.addClass("is-invalid");
                inputElement.after(feedbackElement);
            }

            if (selectElement.length > 0) {
                selectElement.addClass("is-invalid");
                selectElement.after(feedbackElement);
            }
            if (textAreaElement.length > 0) {
                textAreaElement.addClass("is-invalid");
                textAreaElement.after(feedbackElement);
            }
            inputElement.each(function () {
                if (inputElement.attr("type") == "text" || inputElement.attr("type") == "number") {
                    inputElement.on("click", function () {
                        $(this).removeClass("is-invalid");
                    });
                    inputElement.on("change", function () {
                        $(this).removeClass("is-invalid");
                    });
                } else if (inputElement.attr("type") == "date") {
                    inputElement.on("change", function () {
                        $(this).removeClass("is-invalid");
                    });
                } else if (inputElement.attr("type") == "password") {
                    inputElement.on("click", function () {
                        $(this).removeClass("is-invalid");
                    });
                } else if (inputElement.attr("type") == "email") {
                    inputElement.on("click", function () {
                        $(this).removeClass("is-invalid");
                    });
                }
            });
            textAreaElement.each(function () {
                textAreaElement.on("click", function () {
                    $(this).removeClass("is-invalid");
                });
            });
            selectElement.each(function () {
                selectElement.on("click", function () {
                    $(this).removeClass("is-invalid");
                });
            });
        });
    }



    let rupiah = (nominal, rp = false) => {
        if (rp == false) {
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
});

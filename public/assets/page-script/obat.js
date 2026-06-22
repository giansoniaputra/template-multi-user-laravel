$(document).ready(function () {
    let table = $("#table-obat").DataTable({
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
            url: "/dataTablesObat"
        },
        columns: [
            {
                data: null,
                orderable: false,
                render: function (data, type, row, meta) {
                    var pageInfo = $("#table-obat").DataTable().page.info();
                    var index = meta.row + pageInfo.start + 1;
                    return index;
                },
            },
            {
                data: "kode_obat",
            },
            {
                data: "nama_obat",
            },
            {
                data: "jenis_obat",
            },
            {
                data: "satuan",
            },
            {
                data: "harga_beli",
            },
            {
                data: "harga_jual",
            },
            {
                data: "harga_jual2",
            },
            {
                data: "harga_jual3",
            },
            {
                data: "harga_jual4",
            },
            {
                data: "action",
                orderable: true,
                searchable: true,
            },
        ],
        columnDefs: [
            {
                targets: [10], // index kolom atau sel yang ingin diatur
                className: "text-center", // kelas CSS untuk memposisikan isi ke tengah
            },
            {
                targets: [5, 6, 7, 8, 9], // index kolom atau sel yang ingin diatur
                className: "text-right", // kelas CSS untuk memposisikan isi ke tengah
            },
            {
                searchable: false,
                orderable: false,
                targets: 0, // Kolom nomor, dimulai dari 0
            },
        ],
    });
    // Select2
    $('[data-toggle="select2"]').select2();
    // RENDER SELECT JENIS OBAT
    renderFile("/render-jenis-obat", "#element-jenis", { id: "" })
    // KETIKA TOMBOL CLOSE DI TEKAN
    $("#btn-close").on("click", function () {
        reset();
    })

    // KETIKA TOMBOL TAMBAH OBAT DI KLIK
    $("#btn-add-data").on("click", function () {
        $("#modal-obat .modal-title").html("Tambah Obat")
        $("#modal-obat .modal-footer").html(`<button class="btn btn-primary" id="save-data">Tambah</button>`)
        $("#modal-obat").modal("show");
    })

    // KETIKA TOMBOL TAMBBAH DI KLIK
    $("#modal-obat").on("click", "#save-data", function () {
        let button = $(this)
        $(button).attr("disabled", "true");
        // FILES
        let photo = document.querySelector("input[name='gambar']")

        let formData = new FormData();
        if (photo.value != '') {
            formData.append('gambar', photo.files[0]);
        }

        // Mendapatkan data inputan lainnya dari hasil serialize
        let serializedData = $("form[id='form-obat']").serialize();;// Ganti #form dengan ID formulir Anda
        let otherData = serializedData.split("&");

        otherData.forEach(function (item) {
            let keyValue = item.split("=");
            formData.append(keyValue[0], decodeURIComponent(keyValue[1]));
        });
        // FILES
        $.ajax({
            data: formData,
            url: "/obat",
            type: "POST",
            dataType: 'json',
            contentType: false,
            processData: false,
            success: function (response) {
                $(button).removeAttr("disabled");
                reset();
                table.ajax.reload()
                Swal.fire("Success!", response.success, "success");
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

    $("#table-obat").on("click", ".edit-button", function () {
        let id = $(this).data("id");
        $.ajax({
            url: "/obat/" + id + "/edit",
            type: "GET",
            dataType: 'json',
            success: function (response) {
                let data = response.data
                $("#kode_obat").val(data.kode_obat);
                $("#nama_obat").val(data.nama_obat);
                $("#jenis_obat_id").val(data.jenis_obat_id);
                $("#satuan").val(data.satuan);
                $("#stok").val(data.stok);
                $("#harga_beli").val(rupiah(data.harga_beli));
                $("#harga_jual").val(rupiah(data.harga_jual));
                $("#harga_jual2").val(rupiah(data.harga_jual2));
                $("#harga_jual3").val(rupiah(data.harga_jual3));
                $("#harga_jual4").val(rupiah(data.harga_jual4));
                if (data.gambar != null) {
                    document.querySelector("#img-preview").src = "/storage/" + data.gambar
                }
                $("#modal-obat .modal-title").html("Ubah Data Obat")
                $("#modal-obat .modal-footer").html(`<button class="btn btn-primary" id="update-data" data-id="${id}">Ubah</button>`)
                $("#modal-obat").modal("show");
            }
        });
    })

    // KETIKA TOMBOL UPDATE DI KLIK
    $("#modal-obat").on("click", "#update-data", function () {
        let button = $(this)
        $(button).attr("disabled", "true");
        let id = $(this).data("id");
        // FILES
        let photo = document.querySelector("input[name='gambar']")

        let formData = new FormData();
        if (photo.value != '') {
            formData.append('gambar', photo.files[0]);
        }
        formData.append('_method', 'PUT');

        // Mendapatkan data inputan lainnya dari hasil serialize
        let serializedData = $("form[id='form-obat']").serialize();;// Ganti #form dengan ID formulir Anda
        let otherData = serializedData.split("&");

        otherData.forEach(function (item) {
            let keyValue = item.split("=");
            formData.append(keyValue[0], decodeURIComponent(keyValue[1]));
        });
        // FILES
        $.ajax({
            data: formData,
            url: "/obat/" + id,
            type: "POST",
            dataType: 'json',
            contentType: false,
            processData: false,
            success: function (response) {
                $(button).removeAttr("disabled");
                reset();
                table.ajax.reload()
                Swal.fire("Success!", response.success, "success");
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

    //HAPUS DATA
    $("#table-obat").on("click", ".delete-button", function () {
        let id = $(this).attr("data-id");
        confirmDelete('data obat', '/obat/' + id, table)
        // Swal.fire({
        //     title: "Apakah Kamu Yakin?",
        //     text: "Kamu akan menghapus data obat!",
        //     icon: "warning",
        //     showCancelButton: true,
        //     confirmButtonColor: "#3085d6",
        //     cancelButtonColor: "#d33",
        //     confirmButtonText: "Yes, Hapus!",
        // }).then((result) => {
        //     if (result.isConfirmed) {
        //         $.ajax({
        //             data: {
        //                 _method: "DELETE",
        //                 _token: token,
        //             },
        //             url: "/obat/" + id,
        //             type: "POST",
        //             dataType: "json",
        //             success: function (response) {
        //                 table.ajax.reload();
        //                 Swal.fire("Deleted!", response.success, "success");
        //             },
        //         });
        //     }
        // })
    });

    $("#tambah-jenis-obat").on("click", function () {
        $("#modal-obat").modal("hide")
        $("#modal-jenis-obat .modal-title").html("Tambah Jenis Obat")
        $("#modal-jenis-obat .modal-footer").html(`<button class="btn btn-primary" id="save-data">Tambah</button>`)
        $("#modal-jenis-obat").modal("show")
    })

    $("#modal-jenis-obat").on("click", "#save-data", function () {
        // NProgress.start();
        let button = $(this)
        $(button).attr("disabled", "true");
        let formdata = $("form[id='form-jenis-obat']").serialize();
        $.ajax({
            data: formdata,
            url: "/jenis-obat",
            type: "POST",
            dataType: 'json',
            success: function (response) {
                NProgress.done();
                $(button).removeAttr("disabled");
                // Swal.fire("Success!", response.success, "success");
                renderFile("/render-jenis-obat", "#element-jenis", { id: $("#modal-obat #jenis_obat_id").val() })
                $("#jenis_obat").val("")
                $("#modal-jenis-obat").modal("hide")
                $("#modal-obat").modal("show")
            },
            error: function (xhr, status, error) {
                // NProgress.done();
                if (xhr.status == 400) {
                    $(button).removeAttr("disabled");
                    let errors = xhr.responseJSON.errors
                    displayErrors(errors)
                }
            }
        });
    })

    $("#modal-jenis-obat").on("click", "#btn-close", function () {
        $("#modal-jenis-obat").modal("hide")
        $("#modal-obat").modal("show")
    })

    $("#gambar").on("change", function () {
        let image = document.querySelector("#gambar");
        let imgPre = document.querySelector("#img-preview");

        const oFReader = new FileReader();
        oFReader.readAsDataURL(image.files[0]);
        oFReader.onload = function (oFREvent) {
            imgPre.src = oFREvent.target.result;
        }
    })
    // BUKA MODAL EXCEL
    $("#btn-upload-excel").on("click", function () {
        $("#modal-excel").modal("show")
    })
    // UPLOAD EXCEL
    $("#upload-excel").on("click", function () {
        $("#spinner2").html(loader)
        let button = $(this)
        $(button).attr("disabled", "true");
        let excel = document.querySelector("input[name='excel']")

        let formData = new FormData();
        if (excel.value != '') {
            formData.append('excel', excel.files[0]);
        }
        // Mendapatkan data inputan lainnya dari hasil serialize
        let serializedData = $("form[id='form-excel']").serialize();;// Ganti #form dengan ID formulir Anda
        let otherData = serializedData.split("&");

        otherData.forEach(function (item) {
            let keyValue = item.split("=");
            formData.append(keyValue[0], decodeURIComponent(keyValue[1]));
        });
        $.ajax({
            data: formData,
            url: "/import-obat",
            type: "POST",
            dataType: 'json',
            contentType: false,
            processData: false,
            success: function (response) {
                $("#spinner2").html("")
                $(button).removeAttr("disabled");
                table.ajax.reload()
                $("#modal-excel").modal("hide")
                $("#excel").val("")
                Swal.fire("Success!", response.success, "success");
            },
            error: function (xhr, status, error) {
                if (xhr.status == 400) {
                    $("#spinner2").html("")
                    $(button).removeAttr("disabled");
                    let errors = xhr.responseJSON.errors
                    displayErrors(errors)
                } else {
                    $("#spinner2").html("")
                    Swal.fire("Warning!", "Gagal Mengimport!", "warning");
                }
            }
        });
    })


    //KOSONGKAN SEMUA INPUTAN
    function reset() {
        let form = $("form[id='form-obat']").serializeArray();
        form.map((a) => {
            $(`#${a.name}`).val("");
        })
        $("#gambar").val("")
        document.querySelector("#img-preview").src = "/assets/images/atribut/obat.jpg"
        $("#modal-obat .modal-title").html("")
        $("#modal-obat .modal-footer").html("")
        $("#modal-obat").modal("hide")
    }

    let rupiah = (angka) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        })
            .format(angka)
            .replace("Rp", "")
            .replace(/\./g, ",")
    }

    let stok = `<div class="form-group">
                    <label for="stok">Stok</label>&nbsp;<span class="text-danger">*</span>
                    <input type="number" name="stok" id="stok" class="form-control" value="0">
                </div>`;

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

            $("#modal-obat #btn-close").on("click", function () {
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
                if (inputElement.attr("type") == "text" || inputElement.attr("type") == "number" || inputElement.attr("type") == "file") {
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
});

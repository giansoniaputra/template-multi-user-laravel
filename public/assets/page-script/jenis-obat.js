$(document).ready(function () {
    let table = $("#table-jenis-obat").DataTable({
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
            url: "/dataTablesJenisObat",
            type: "GET",
        },
        columns: [
            {
                data: null,
                orderable: false,
                render: function (data, type, row, meta) {
                    var pageInfo = $("#table-jenis-obat").DataTable().page.info();
                    var index = meta.row + pageInfo.start + 1;
                    return index;
                },
            },
            {
                data: "jenis_obat",
            },
            {
                data: "action",
                orderable: true,
                searchable: true,
            },
        ],
        columnDefs: [
            {
                targets: [2], // index kolom atau sel yang ingin diatur
                className: "text-center", // kelas CSS untuk memposisikan isi ke tengah
            },
        ],
    });
    $("#btn-close").on("click", function () {
        reset()
    })

    $("#btn-add-data").on("click", function () {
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
                reset();
                table.ajax.reload()
                Swal.fire("Success!", response.success, "success");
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

    $("#table-jenis-obat").on("click", ".edit-button", function () {
        let id = $(this).data("id");
        $.ajax({
            url: "/jenis-obat/" + id + "/edit",
            type: "GET",
            dataType: 'json',
            success: function (response) {
                $("#jenis_obat").val(response.data.jenis_obat)
                $("#modal-jenis-obat .modal-title").html("Ubah Jenis Obat")
                $("#modal-jenis-obat .modal-footer").html(`<button class="btn btn-primary" id="update-data" data-id="${id}">Ubah</button>`)
                $("#modal-jenis-obat").modal("show")
            }
        });
    })

    $("#modal-jenis-obat").on("click", "#update-data", function () {
        let id = $(this).data("id");
        let button = $(this)
        $(button).attr("disabled", "true");
        let formdata = $("form[id='form-jenis-obat']").serialize();
        $.ajax({
            data: formdata + "&_method=PUT",
            url: "/jenis-obat/" + id,
            type: "POST",
            dataType: 'json',
            success: function (response) {
                NProgress.done();
                $(button).removeAttr("disabled");
                reset();
                table.ajax.reload()
                Swal.fire("Success!", response.success, "success");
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

    //HAPUS DATA
    $("#table-jenis-obat").on("click", ".delete-button", function () {
        let id = $(this).attr("data-id");
        let token = $(this).attr("data-token");
        Swal.fire({
            title: "Apakah Kamu Yakin?",
            text: "Kamu akan menghapus data jenis obat!",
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
                    url: "/jenis-obat/" + id,
                    type: "POST",
                    dataType: "json",
                    success: function (response) {
                        table.ajax.reload();
                        Swal.fire("Deleted!", response.success, "success");
                    },
                });
            }
        });
    });
    //KOSONGKAN SEMUA INPUTAN
    function reset() {
        let form = $("form[id='form-jenis-obat']").serializeArray();
        form.map((a) => {
            $(`#${a.name}`).val("");
        })
        $("#modal-jenis-obat .modal-title").html("")
        $("#modal-jenis-obat .modal-footer").html("")
        $("#modal-jenis-obat").modal("hide")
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

            $("#modal-jenis-obat #btn-close").on("click", function () {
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
});

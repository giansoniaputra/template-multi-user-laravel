$(document).ready(function () {
    // RENDER BUTTON ADD DATA STOK OPNAME
    $("#action-button-opname").html(
        `<button class="btn btn-info btn-sm" id="btn-add-data-stok-opname">Tambah Stok Opname</button>`
    );
    // RENDER VIEW DATATABLES
    renderFileProgress("/render-dataTables", "#render-element");

    // TAMBAHKAN DATA STOK OPNAME
    $("#action-button-opname").on(
        "click",
        "#btn-add-data-stok-opname",
        function () {
            NProgress.start();
            let button = $(this);
            $(button).attr("disabled", "true");
            let formdata = $('form[id="form-stok-opname"]').serialize();
            $.ajax({
                data: formdata,
                url: "/stok-opname",
                type: "POST",
                dataType: "json",
                success: function (response) {
                    NProgress.done();
                    $(button).removeAttr("disabled");
                    reset();
                    table.ajax.reload();
                    webalerts.createAlert("success", response.success, 2000);
                },
                error: function (xhr, status, error) {
                    if (xhr.status == 400) {
                        NProgress.done();
                        $(button).removeAttr("disabled");
                        let errors = xhr.responseJSON.errors;
                        displayErrors(errors);
                    }
                },
            });
        }
    );

    // EDIT OPNAME
    $("#render-element").on("click", ".edit-button", function () {
        NProgress.start();
        let id = $(this).data("id");
        $.ajax({
            url: "/stok-opname/" + id + "/edit",
            type: "GET",
            dataType: "json",
            success: function (response) {
                NProgress.done();
                $("#kategori").val(response.data.kategori);
                $("#tanggal").val(response.data.tanggal);
                $("#action-button-opname").html(
                    `<button class="btn btn-info btn-sm" data-id="${id}" id="btn-update-data-stok-opname">Update Stok Opname</button>
                        <button class="btn btn-danger btn-sm"id="btn-batal-data-stok-opname">Batal</button>`
                );
            },
        });
    });
    // RENDER TABLE DAFTAR OBAT STOK OPNAME
    $("#render-element").on("click", ".input-button", function () {
        let id = $(this).data("id");
        renderFileProgress('/stok-opname/' + id, "#render-element", {}, [$("#row-stok-opname").addClass('d-none')])
    });
    // KEMBALI KE STOK OPNAME
    $("#render-element").on("click", "#btn-back-opname", function () {
        renderFileProgress("/render-dataTables", "#render-element", {}, [$("#row-stok-opname").removeClass('d-none')]);
    });
    // AMBIL DATA OPNAME YANG AKAN DIEDIT
    $("#action-button-opname").on(
        "click",
        "#btn-batal-data-stok-opname",
        function () {
            $("#action-button-opname").html(
                `<button class="btn btn-info btn-sm" id="btn-add-data-stok-opname">Tambah Stok Opname</button>`
            );
            reset();
        }
    );
    $("#action-button-opname").on(
        "click",
        "#btn-update-data-stok-opname",
        function () {
            NProgress.start();
            let id = $(this).data("id");
            let button = $(this);
            $(button).attr("disabled", "true");
            let formdata = $('form[id="form-stok-opname"]').serialize();
            $.ajax({
                data: formdata + "&_method=PUT",
                url: "/stok-opname/" + id,
                type: "POST",
                dataType: "json",
                success: function (response) {
                    NProgress.done();
                    $(button).removeAttr("disabled");
                    reset();
                    table.ajax.reload();
                    $("#action-button-opname").html(
                        `<button class="btn btn-info btn-sm" id="btn-add-data-stok-opname">Tambah Stok Opname</button>`
                    );
                    webalerts.createAlert("success", response.success, 2000);
                },
                error: function (xhr, status, error) {
                    if (xhr.status == 400) {
                        NProgress.done();
                        $(button).removeAttr("disabled");
                        let errors = xhr.responseJSON.errors;
                        displayErrors(errors);
                    }
                },
            });
        }
    );
    // UPDATE STOK OPNAME
    $("#render-element").on("click", ".update-opname-button", function () {
        let id = $(this).data("id");
        let stok_opname_id = $("input[id='stok_opname_id']").val();
        let obat_id = $(this).data("obat_id");
        let jumlah_real = $('input[id="data-obat-' + obat_id + '"]').val();
        let stok_sistem = $('span[id="data-stok-' + obat_id + '"]').attr('data-stok_sistem');
        if (id) {
            id = id;
        } else {
            id = null;
        }
        if (jumlah_real == '' || jumlah_real < 0) {
            Swal.fire("Info!", "Silahkan Masukan Jumlah!", "info");
        } else {

            $.ajax({
                data: {
                    _token: csrfToken,
                    _method: 'PUT',
                    id: id,
                    stok_opname_id: stok_opname_id,
                    obat_id: obat_id,
                    jumlah_real: jumlah_real,
                    stok_sistem: stok_sistem,
                },
                url: "/update-stok-opname",
                type: "POST",
                dataType: 'json',
                success: function (response) {
                    webalerts.createAlert("success", response.success, 2000);
                    table_detail_opname.ajax.reload()
                }
            });
        }
    })
    $("#render-element").on("click", ".update-opname-button2", function () {
        let id = $(this).data("id");
        let stok_opname_id = $("input[id='stok_opname_id']").val();
        let obat_id = $(this).data("obat_id");
        let jumlah_real = $('input[id="data-obat-' + obat_id + '-2"]').val();
        let stok_sistem = $('span[id="data-stok-' + obat_id + '-2"]').attr('data-stok_sistem');
        if (id) {
            id = id;
        } else {
            id = null;
        }
        if (jumlah_real == '' || jumlah_real < 0) {
            Swal.fire("Info!", "Silahkan Masukan Jumlah!", "info");
        } else {

            $.ajax({
                data: {
                    _token: csrfToken,
                    _method: 'PUT',
                    id: id,
                    stok_opname_id: stok_opname_id,
                    obat_id: obat_id,
                    jumlah_real: jumlah_real,
                    stok_sistem: stok_sistem,
                },
                url: "/update-stok-opname",
                type: "POST",
                dataType: 'json',
                success: function (response) {
                    webalerts.createAlert("success", response.success, 2000);
                    table_detail_opname.ajax.reload()
                    table_detail_opname2.ajax.reload()
                }
            });
        }
    })

    //KOSONGKAN SEMUA INPUTAN
    function reset() {
        $("#kategori").val("");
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

            $(".btn-close").on("click", function () {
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
                    $(
                        '<p class="p-0 m-0" style="font-style=:italic">' +
                        message +
                        "</p>"
                    )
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
                if (
                    inputElement.attr("type") == "text" ||
                    inputElement.attr("type") == "number"
                ) {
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

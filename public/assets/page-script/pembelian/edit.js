$(document).ready(function () {
    let table = $("#table-keranjang").DataTable({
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
            url: "/dataTablesDetailPembelian",
            type: "GET",
            data: (a) => {
                a.pembelian_id = $("#current-id").val()
            },
        },
        columns: [{
            data: null,
            orderable: false,
            render: function (data, type, row, meta) {
                var pageInfo = $("#table-keranjang").DataTable().page.info();
                var index = meta.row + pageInfo.start + 1;
                return index;
            },
        },
        {
            data: null,
            render: (data) => {
                return data.obat.nama_obat
            },
        },
        {
            data: "jenis_stok"
        },
        {
            data: "jumlah"
        },
        {
            data: "harga"
        },
        {
            data: "diskon"
        },
        {
            data: "harga2"
        },

        {
            data: null,
            render: (data) => {
                return `
                <button class="btn btn-rounded btn-sm btn-warning text-dark edit-button" title="Edit Data" data-id="${data.id}"><i class="fas fa-edit"></i></button>
                <button class="btn btn-rounded btn-sm btn-danger text-white delete-button" title="Hapus Data" data-id="${data.id}" data-token="${csrfToken}"><i class="fas fa-trash-alt"></i></button>
                    `
            }
        }
        ],
    });

    // RENDER SUPPLIER
    renderFile("/render-supplier", "#element-supplier", { id: $("#current-supplier").val() })
    // RENTER TOTAL
    let renderTotal = () => {
        $("#total-keranjang").html("Sedang memuat total...");
        $.ajax({
            data: {
                diskon: $("#diskon").val(),
                ppn: $("#ppn").val(),
                id: $("input[name='pembelian_id']").val()
            },
            url: "/render-total-keranjang",
            type: "GET",
            dataType: 'json',
            success: function (response) {
                $("#total-keranjang").html(response.total);
            }
        });
    }

    renderTotal()

    // KETIK DISKON DI KETIK
    $("#diskon").on("keyup", function () {
        renderTotal();
    })
    $("#ppn").on("keyup", function () {
        renderTotal();
    })
    // RENDER ELEMENT JATUh TEMPO
    $("input[name='jenis_bayar']").each(function () {
        $(this).on("click", function () {
            let val = $(this).val()
            if (val == 1) {
                $("#tanggal_jatuh_tempo").removeAttr("disabled")
                $("#tanggal_jatuh_tempo").prev().html("*")
            } else {
                $("#tanggal_jatuh_tempo").attr("disabled", "true")
                $("#tanggal_jatuh_tempo").prev().html("")
                $("#tanggal_jatuh_tempo").next().remove()
                $("#tanggal_jatuh_tempo").removeClass("is-invalid")
            }
        })
    })

    // KEMBALI
    $("#kembali").on("click", function () {
        renderFileProgress('/pembelian-index', "#render-element")
    })

    // KEBUTUHAN RESET
    $("#btn-action-keranjang").html(`<button type="button" class="btn btn-info btn-sm waves-effect waves-light" id="btn-add-obat" data-pembelian_id="${$("#current_id").val()}">Tambahkan</button>`)
    $("#form-keranjang").on("click", "#btn-batal-obat", function () {
        reset2()
    })

    // PERACTIONAN
    $("input.money").simpleMoneyFormat({
        currencySymbol: "Rp",
        decimalPlaces: 0,
        thousandsSeparator: ".",
    });
    $("#render-element").on("click", "#tambah-supplier", function () {
        $("#modal-supplier .modal-title").html("Tambah Supplier")
        $("#modal-supplier .modal-footer").html(`<button class="btn btn-primary" id="save-data">Tambah</button>`)
        $("#modal-supplier").modal("show");
    })

    // KETIKA TOMBOL TAMBBAH DI KLIK
    $("#modal-supplier").on("click", "#save-data", function () {
        let button = $(this)
        $(button).attr("disabled", "true");
        let formdata = $("form[id='form-supplier']").serialize();
        $.ajax({
            data: formdata,
            url: "/supplier",
            type: "POST",
            dataType: 'json',
            success: function (response) {
                $(button).removeAttr("disabled");
                reset();
                renderFile("/render-supplier", "#element-supplier", { id: $("#current-supplier").val() });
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

    $("#modal-supplier").on("click", "#btn-close", function () {
        reset()
    })

    // MASUKAN KE KERANJANG
    $("#form-keranjang").on("click", "#btn-add-obat", function () {
        NProgress.start()
        let button = $(this)
        $(button).attr("disabled", "true");
        let x = 0;
        $("input[name='jenis_stok']").each(function (data) {
            if ($(this)[0].checked == false) {
                x += 1;
            }
        })
        if (x == 3) {
            Swal.fire("Info!", "Silahkan Pilih Jenis Stok", "info");
            NProgress.done()
            $(button).removeAttr("disabled");
            return
        }
        let formdata = $('form[id="form-keranjang"]').serialize();
        $.ajax({
            data: formdata,
            url: "/detail-pembelian",
            type: "POST",
            dataType: 'json',
            success: function (response) {
                NProgress.done()
                $(button).removeAttr("disabled");
                reset2();
                renderTotal()
                table.ajax.reload()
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

    $("#table-keranjang").on("click", ".edit-button", function () {
        NProgress.start()
        let id = $(this).data("id")
        $.ajax({
            url: "/detail-pembelian/" + id + "/edit",
            type: "GET",
            dataType: 'json',
            success: function (response) {
                NProgress.done()
                $("#form-keranjang #obat_id").val(response.data.obat_id).trigger("change");
                $("#jumlah").val(response.data.jumlah);
                $("#harga").val(response.data.harga);
                $("#diskon").val(response.data.diskon * 100);
                let jenisStok2 = document.querySelectorAll('input[name="jenis_stok"]')
                jenisStok2.forEach(function (event) {
                    if (event.getAttribute("value") != response.data.jenis_stok) {
                        event.removeAttribute("checked");
                    } else {
                        event.setAttribute("checked", true);
                    }
                })
                $("#btn-action-keranjang").html(`
                    <button type="button" class="btn btn-info btn-sm waves-effect waves-light" id="btn-update-obat" data-id="${id}">Update</button>
                    <button type="button" class="btn btn-danger btn-sm waves-effect waves-light" id="btn-batal-obat">Batal Edit</button>
                `)

            }
        });
    })

    $("#form-keranjang").on("click", "#btn-update-obat", function () {
        NProgress.start()
        let id = $(this).data("id")
        let button = $(this)
        $(button).attr("disabled", "true");
        let x = 0;
        $("input[name='jenis_stok']").each(function (data) {
            if ($(this)[0].checked == false) {
                x += 1;
            }
        })
        if (x == 3) {
            Swal.fire("Info!", "Silahkan Pilih Jenis Stok", "info");
            NProgress.done()
            $(button).removeAttr("disabled");
            return
        }
        let formdata = $('form[id="form-keranjang"]').serialize();
        $.ajax({
            data: formdata + "&_method=PUT",
            url: "/detail-pembelian/" + id,
            type: "POST",
            dataType: 'json',
            success: function (response) {
                NProgress.done()
                $(button).removeAttr("disabled");
                reset2();
                renderTotal()
                table.ajax.reload()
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

    //HAPUS DATA
    $("#table-keranjang").on("click", ".delete-button", function () {
        let id = $(this).attr("data-id");
        let token = $(this).attr("data-token");
        Swal.fire({
            title: "Apakah Kamu Yakin?",
            text: "Kamu akan menghapus detail transaksi!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Hapus!",
        }).then((result) => {
            if (result.isConfirmed) {
                NProgress.start()
                $.ajax({
                    data: {
                        _method: "DELETE",
                        _token: token,
                    },
                    url: "/detail-pembelian/" + id,
                    type: "POST",
                    dataType: "json",
                    success: function (response) {
                        renderTotal()
                        NProgress.done()
                        table.ajax.reload();
                    },
                });
            }
        });
    });

    $("#save-transaksi-pembelian").on("click", function () {
        let id = $(this).data("id");
        NProgress.start()
        let button = $(this)
        $(button).attr("disabled", "true");
        let formdata = $('form[id="form-pembelian"]').serialize();
        $.ajax({
            data: formdata + "&_method=PUT",
            url: "/pembelian/" + id,
            type: "POST",
            dataType: 'json',
            success: function (response) {
                renderFileProgress("/pembelian-index", "#render-element");
                NProgress.done()
                Swal.fire("Success!", response.success, "success");
            },
            error: function (xhr, status, error) {
                if (xhr.status == 400) {
                    NProgress.done()
                    $(button).removeAttr("disabled");
                    let errors = xhr.responseJSON.errors
                    let kosong = xhr.responseJSON.kosong
                    if (errors) {
                        displayErrors(errors)
                    } else if (kosong) {
                        Swal.fire("Info!", kosong, "warning");
                    }
                }
            }
        });
    })

    //KOSONGKAN SEMUA INPUTAN
    function reset() {
        let form = $("form[id='form-supplier']").serializeArray();
        form.map((a) => {
            $(`#${a.name}`).val("");
        })
        $("#modal-supplier").modal("hide");
    }
    function reset2() {
        let form = $("form[id='form-keranjang']").serializeArray();
        form.map((a) => {
            if (a.name != 'pembelian_id') {
                $(`#${a.name}`).val("");
            }
        })
        $("#obat_id").trigger("change").val("");
        $("#btn-action-keranjang").html(`<button type="button" class="btn btn-info btn-sm waves-effect waves-light" id="btn-add-obat" data-pembelian_id="${$("#current_id").val()}">Tambahkan</button>`)
        $("#modal-supplier").modal("hide");
    }

    // FUNCTION CURRENCY
    let rupiah = (angka, idr = false) => {
        if (idr == false) {
            return new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
                minimumFractionDigits: 0,
            })
                .format(angka)
                .replace("Rp", "")
                .replace(/\./g, ",")
        } else {
            return new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
                minimumFractionDigits: 0,
            })
                .format(angka)
                .replace(/\./g, ",")
        }
    }

    $("#obat_id").on("change", function () {
        $("#p-obat_id").remove()
    })

    $("#form-pembelian").on("change", "#supplier_id", function () {
        $("#p-supplier_id").remove()
    })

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

            $("#modal-supplier").on("click", "#btn-close", function () {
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
                    $('<p class="p-0 m-0" style="font-style=:italic" id="p-' + field + '">' + message + "</p>")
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

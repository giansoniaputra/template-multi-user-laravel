$(document).ready(function () {
    $("#select2").select2()
    $("#kembali").on("click", function () {
        renderFileProgress("/pembelian-index", "#render-element");
    })
    $("#btn-action-keranjang").html(`<button type="button" class="btn btn-info btn-sm waves-effect waves-light" id="btn-add-obat">Masukan</button>`)
    let table = $("#table-keranjang").DataTable({
        responsive: true,
        responsive: !0,
        lengthChange: false,
        searching: false,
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
            url: "/dataTablesKeranjangPembelian",
        },
        columns: [
            {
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
                }
            },
            {
                data: "jenis_stok",
            },
            {
                data: "jumlah",
            },
            {
                data: "harga",
            },
            {
                data: "diskon",
            },
            {
                data: "harga2",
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

    // renderFile("/render-select-obat", "#element-obat", { add: true });
    $("input.money").simpleMoneyFormat({
        currencySymbol: "Rp",
        decimalPlaces: 0,
        thousandsSeparator: ".",
    });
    // TAMBAH DATA OBAT
    let stok = `<div class="form-group">
                    <label for="stok">Stok</label>&nbsp;<span class="text-danger">*</span>
                    <input type="number" name="stok" id="stok" class="form-control" value="0">
                </div>`;
    $("#tambah-obat").on("click", function () {
        // TAMBAH OBAT
        $("#stok-obat").html(stok)
        $("#modal-obat .modal-title").html("Tambah Obat")
        $("#modal-obat .modal-footer").html(`<button class="btn btn-primary" id="save-data">Tambah</button>`)
        $("#modal-obat").modal("show");

    })

    $("#modal-obat").on("click", "#save-data", function () {
        let button = $(this)
        $(button).attr("disabled", "true");
        $("#spinner2").html(loader2)
        // FILES
        let photo = document.querySelector("input[name='gambar']")

        let formData = new FormData();
        if (photo.value != '') {
            formData.append('gambar', photo.files[0]);
        }

        // Mendapatkan data inputan lainnya dari hasil serialize
        let serializedData = $("form[id='form-obat']").serialize();; // Ganti #form dengan ID formulir Anda
        let otherData = serializedData.split("&");

        otherData.forEach(function (item) {
            let keyValue = item.split("=");
            formData.append(keyValue[0], decodeURIComponent(keyValue[1]));
        });
        // FILES
        $.ajax({
            data: formData
            , url: "/obat"
            , type: "POST"
            , dataType: 'json'
            , contentType: false
            , processData: false
            , success: function (response) {
                // renderFile("/render-select-obat", "#element-obat", { add: true });
                $(button).removeAttr("disabled");
                $("#modal-obat").modal("hide")
                Swal.fire("Success!", response.success, "success");
                renderFileProgress("/pembelian/create", "#render-element");
                $("#spinner2").html("")
            }
            , error: function (xhr, status, error) {
                if (xhr.status == 400) {
                    $("#spinner2").html("")
                    $(button).removeAttr("disabled");
                    let errors = xhr.responseJSON.errors
                    displayErrors(errors)
                }
            }
        });
    })
    // TAMBAH DATA OBAT
    $("#tambah-supplier").on("click", function () {
        $("#modal-supplier .modal-title").html("Tambah Supplier")
        $("#modal-supplier .modal-footer").html(`<button class="btn btn-primary" id="save-data">Tambah</button>`)
        $("#modal-supplier").modal("show");
    })

    // KETIKA JENIS STOK DI PILIH
    const jenisStok = document.querySelectorAll('input[name="jenis_stok"]')
    jenisStok.forEach((data) => {
        data.addEventListener('change', function () {
            let val = this.value;
            $("#jenis-jumlah").html(val);
        })
    })
    // RENTER TOTAL
    let renderTotal = () => {
        $("#total-keranjang").html("Sedang memuat total...");
        $.ajax({
            data: {
                diskon: $("#diskon").val(),
                ppn: $("#ppn").val()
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
    // KETIKA TOMBOL TAMBBAH DI KLIK
    $("#modal-supplier").on("click", "#save-data", function () {
        let button = $(this)
        $(button).attr("disabled", "true");
        $("#spinner2").html(loader2)
        let formdata = $("form[id='form-supplier']").serialize();
        $.ajax({
            data: formdata,
            url: "/supplier",
            type: "POST",
            dataType: 'json',
            success: function (response) {
                $(button).removeAttr("disabled");
                $("#modal-supplier").modal("hide")
                renderFileProgress("/pembelian/create", "#render-element");
                $("#spinner2").html("")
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
            url: "/keranjang-pembelian",
            type: "POST",
            dataType: 'json',
            success: function (response) {
                NProgress.done()
                $(button).removeAttr("disabled");
                reset2();
                renderTotal();
                table.ajax.reload()
                renderFile("/render-select-obat", "#element-obat", { add: true });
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
            url: "/keranjang-pembelian/" + id + "/edit",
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
            url: "/keranjang-pembelian/" + id,
            type: "POST",
            dataType: 'json',
            success: function (response) {
                NProgress.done()
                $(button).removeAttr("disabled");
                reset2();
                renderFile("/render-select-obat", "#element-obat", { add: true });
                renderTotal();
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
                    url: "/keranjang-pembelian/" + id,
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
        NProgress.start()
        let button = $(this)
        $(button).attr("disabled", "true");
        let formdata = $('form[id="form-pembelian"]').serialize();
        $.ajax({
            data: formdata,
            url: "/pembelian",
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

    $("#form-keranjang").on("click", "#btn-batal-obat", function () {
        reset2()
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
            $(`#${a.name}`).val("");
        })
        $("#obat_id").trigger("change").val("");
        $("#btn-action-keranjang").html(`<button type="button" class="btn btn-info btn-sm waves-effect waves-light" id="btn-add-obat">Masukan</button>`)
        $("#modal-supplier").modal("hide");
    }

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

    // ELEMENT JAATUH TEMPO
    // elementJatuhTempo = () => {
    //     return `

    //     `
    // }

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

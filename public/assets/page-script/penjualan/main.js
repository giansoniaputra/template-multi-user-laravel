$(document).ready(function () {
    let table = $("#table-keranjang-penjualan").DataTable({
        responsive: true,
        responsive: !0,
        searching: false,
        processing: true,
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
            url: "/dataTablesKeranjangPenjualan"
        },
        columns: [{
            data: null,
            orderable: false,
            render: function (data, type, row, meta) {
                var pageInfo = $("#table-keranjang-penjualan").DataTable().page.info();
                var index = meta.row + pageInfo.start + 1;
                return index;
            },
        }, {
            data: "nama_obat",
        }, {
            data: "jumlah",
        }, {
            data: null,
            render: (data) => {
                return rupiah(data.harga_jual)
            }
        }, {
            data: "diskon",
        }, {
            data: null,
            render: (data) => {
                return rupiah(data.jumlah * (data.harga_jual - ((data.diskon / 100) * data.harga_jual)))
            }
        }, {
            data: "action",
            orderable: true,
            searchable: true,
        },],
        columnDefs: [{
            targets: [6], // index kolom atau sel yang ingin diatur
            className: "text-center", // kelas CSS untuk memposisikan isi ke tengah
        }, {
            searchable: false,
            orderable: false,
            targets: 0, // Kolom nomor, dimulai dari 0
        },],
    });


    $(".select2").select2()
    renderFileProgress('/penjualan-index', '#render-element')
    // renderFileProgress('/struk-penjualan', '#render-penjualan', { id: 4 }, [$("#row-filter").addClass('d-none'), $("#row-daftar-obat").addClass('d-none')])

    $("#filter-obat").on("change", function () {
        let id = $(this).val()
        renderFileProgress('/penjualan-index', '#render-element', {
            search: id
        })
    })

    // KETIKA KERANJANG DI KLIK
    $("#btn-keranjang").on("click", function () {
        total_transaksi()
        table.ajax.reload()
        $("#modal-keranjang").modal("show")
    })

    // EDIT DETAIL PENJUALAN
    $("#table-keranjang-penjualan").on("click", ".edit-button", function () {
        let id = $(this).data("id")
        $.ajax({
            url: "/keranjang-penjualan/" + id + "/edit",
            type: "GET",
            dataType: 'json',
            success: function (response) {
                $("#nama_obat").val(response.data.nama_obat)
                renderFile("/render-harga", "#input-harga", { obat_id: response.data.obat_id, harga_jual: response.data.harga_jual })
                $("#jumlah").val(response.data.jumlah)
                $("#diskon").val(response.data.diskon)
                $("#modal-keranjang").modal("hide")
                $("#modal-checkout .modal-footer").html(`<button type="button" class="btn btn-info btn-sm" id="update-cart" data-id="${id}">Update</button>`)
                $("#modal-checkout #render-close").html(`
                <button type="button" class="close waves-effect waves-light" id="btn-close2" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">×</span>
                </button>
            `)
                $("#modal-checkout .modal-title").html("Edit Detail Penjualan")

                $("#modal-checkout").modal("show")
            }
        });
    })

    $("#modal-checkout").on("click", "#update-cart", function () {
        let id = $(this).data("id");
        let button = $(this)
        $(button).attr("disabled", "true");
        let formdata = $('form[id="form-checkout"]').serialize();
        $.ajax({
            data: formdata + "&_method=PUT",
            url: "/keranjang-penjualan/" + id,
            type: "POST",
            dataType: 'json',
            success: function (response) {
                $(button).removeAttr("disabled");
                total_transaksi()
                table.ajax.reload()
                $("#nama_obat").val("")
                $("#input-harga").html("")
                $("#diskon").val(0)
                $("#jumlah").val(1)
                $("#modal-checkout").modal("hide")
                $("#modal-keranjang").modal("show")
                webalerts.createAlert("info", response.success, 2000);
            },
            error: function (xhr, status, error) {
                if (xhr.status == 400) {
                    $(button).removeAttr("disabled");
                    let errors = xhr.responseJSON.errors.jumlah
                    Swal.fire("Info!", errors[0], "warning");
                }
            }
        });
    })

    //HAPUS DATA
    $("#table-keranjang-penjualan").on("click", ".delete-button", function () {
        let id = $(this).attr("data-id");
        let token = $(this).attr("data-token");
        Swal.fire({
            title: "Apakah Kamu Yakin?",
            text: "Kamu akan menghapus detail pesanan!",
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
                    url: "/keranjang-penjualan/" + id,
                    type: "POST",
                    dataType: "json",
                    success: function (response) {
                        total_transaksi()
                        cekKeranjang()
                        table.ajax.reload();
                        webalerts.createAlert("info", response.success, 2000);
                    },
                });
            }
        });
    });

    // CHEKOUT
    $("#save-penjualan").on("click", function () {
        $("#spinner2").html(loader2);
        let button = $(this)
        $(button).attr("disabled", "true");
        let formdata = $('form[id="form-transaksi-penjulan"]').serialize();
        $.ajax({
            data: formdata,
            url: "/penjualan",
            type: "POST",
            dataType: 'json',
            success: function (response) {
                $("#spinner2").html("");
                $(button).removeAttr("disabled");
                resetKeranjang();
                cekKeranjang()
                total_transaksi()
                table.ajax.reload()
                renderFileProgress('/struk-penjualan', '#render-penjualan', { id: response.id, id_element: 'btn-back-penjualan' }, [$("#row-filter").addClass('d-none'), $("#row-daftar-obat").addClass('d-none')])
                $("#modal-keranjang").modal('hide');
                webalerts.createAlert("success", response.success, 5000);
            },
            error: function (xhr, status, error) {
                if (xhr.status == 400) {
                    $("#spinner2").html("");
                    $(button).removeAttr("disabled");
                    let errors = xhr.responseJSON.errors
                    let error = xhr.responseJSON.error
                    if (error) {
                        Swal.fire("Info!", error, "warning");
                    } else if (errors) {
                        displayErrors(errors)
                    }
                }
            }
        });

    })

    $("#render-penjualan").on("click", "#btn-back-penjualan", function () {
        renderFileProgress('/penjualan-index', '#render-element', {}, [
            $("#row-filter").removeClass('d-none'),
            $("#row-daftar-obat").removeClass('d-none'),
            $("#render-penjualan").html("")
        ])
    })


    // LIHAT HISTORY
    $("#btn-history").on("click", function () {
        renderFileProgress('/history-penjualan', '#render-penjualan', {}, [$("#row-filter").addClass('d-none'), $("#row-daftar-obat").addClass('d-none')])

    })

    $("#render-penjualan").on("click", "#btn-back-history", function () {
        renderFileProgress('/history-penjualan', '#render-penjualan', {}, [$("#row-filter").addClass('d-none'), $("#row-daftar-obat").addClass('d-none')])
    })

    $("#modal-checkout").on("click", "#btn-close2", function () {
        $("#nama_obat").val("")
        $("#input-harga").html("")
        $("#diskon").val(0)
        $("#jumlah").val(1)
        $("#modal-keranjang").modal("show")
    })

    $("#modal-keranjang").on("click", "#btn-close", function () {
        resetKeranjang()
    })


    // --------------------HALAMAN INDEX---------------------------------------------------------------------------------
    document.querySelector('#render-element').addEventListener('click', function (a) {
        if (a.target.getAttribute('class') == 'page-link') {
            a.preventDefault()
            originalUrl = a.target.getAttribute("href")
            // Buat objek URL dari string URL
            let url = new URL(originalUrl);

            // Ambil path dan query string dari URL
            let newUrl = url.pathname + url.search;

            renderFileProgress(newUrl, "#render-element", {}, [document.location.href = "#"])
        }
    })

    cekKeranjang()

    $("#render-element").on("click", "#add-to-cart", function () {
        let obat_id = $(this).data("obat_id")
        let nama_obat = $(this).data("nama_obat")
        $("#obat_id").val(obat_id)
        $("#nama_obat").val(nama_obat)
        renderFile("/render-harga", "#input-harga", { obat_id: obat_id })
        $("#modal-checkout .modal-title").html("Detail Penjualan")
        $("#modal-checkout .modal-footer").html(`<button type="button" class="btn btn-info btn-sm" id="save-cart">Masukan</button>`)
        $("#modal-checkout #render-close").html(`
            <button type="button" class="close waves-effect waves-light" id="btn-close" data-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">×</span>
            </button>
        `)
        $("#modal-checkout").modal("show")
    })

    $("#min-jumlah").on("click", function () {
        let jumlah = $("#jumlah")
        if (jumlah.val() > 1) {
            $("#jumlah").val(parseInt(jumlah.val()) - 1)
        }
    })
    $("#add-jumlah").on("click", function () {
        let jumlah = $("#jumlah")
        $("#jumlah").val(parseInt(jumlah.val()) + 1)
    })

    $("#modal-checkout").on("click", "#btn-close", function () {
        $("#nama_obat").val("")
        $("#input-harga").html("")
        $("#diskon").val(0)
        $("#jumlah").val(1)
    })

    $("#modal-checkout").on("click", "#save-cart", function () {
        let button = $(this)
        $(button).attr("disabled", "true");
        let formdata = $('form[id="form-checkout"]').serialize();
        $.ajax({
            data: formdata,
            url: "/keranjang-penjualan",
            type: "POST",
            dataType: 'json',
            success: function (response) {
                $(button).removeAttr("disabled");
                $("#nama_obat").val("")
                $("#input-harga").html("")
                $("#diskon").val(0)
                $("#jumlah").val(1)
                $("#modal-checkout").modal("hide")
                cekKeranjang()
                webalerts.createAlert("info", response.success, 2000);
            },
            error: function (xhr, status, error) {
                if (xhr.status == 400) {
                    $(button).removeAttr("disabled");
                    let errors = xhr.responseJSON.errors.jumlah
                    Swal.fire("Info!", errors[0], "warning");
                }
            }
        });
    })
    // --------------------AKHIR HALAMAN INDEX---------------------------------------------------------------------------------

    // --------------------HALAMAN HISTORY---------------------------------------------------------------------------------
    $("#render-penjualan").on("click", ".cetak-button", function () {
        let id = $(this).data("id");
        renderFileProgress('/struk-penjualan', '#render-penjualan', { id: id, id_element: 'btn-back-history' }, [$("#row-filter").addClass('d-none'), $("#row-daftar-obat").addClass('d-none')])
    })

    $("#render-penjualan").on("click", "#btn-back-history", function () {
        renderFileProgress('/history-penjualan', '#render-penjualan', { deklarasi: false })
    })
    $("#render-penjualan").on("click", "#btn-cetak-struk", function () {
        let id = $(this).data("id");
        $.ajax({
            data: { id: id },
            url: "/cetak-struk-penjualan",
            type: "GET",
            dataType: 'json',
            success: function (response) {
                webalerts.createAlert("info", response.success, 2000);
            },
            error: function (xhr, status, error) {
                if (xhr.status == 400) {
                    let errors = xhr.responseJSON
                    console.log(errors)
                }
            }
        });
    })



    // --------------------AKHIR HALAMAN HISTORY---------------------------------------------------------------------------------


    let resetKeranjang = () => {
        $("#nama_pelanggan").val("")
        $("#tanggal_transaksi").val(curDate)
        $("#total_transaksi").val("Sedang Memuat Total...")
    }

    // TEMPLATE
    let rupiah = (nominal) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        })
            .format(nominal)
            .replace(/\./g, ",")
    }

    let total_transaksi = () => {
        $("#total_transaksi").val("Sedang Memuat Total...")
        $.ajax({
            url: "/cek-total-penjualan",
            type: "GET",
            dataType: 'json',
            success: function (response) {
                $("#total_transaksi").val(rupiah(response.total))
            }
        });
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

            $("#modal-keranjang").on("click", "#btn-close", function () {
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

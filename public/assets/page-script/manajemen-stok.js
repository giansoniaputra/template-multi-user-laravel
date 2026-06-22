$(document).ready(function () {
    let table = $("#table-manajemen-stok").DataTable({
        responsive: true,
        responsive: !0,
        lengthChange: false,
        processing: true,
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
            url: "/dataTablesStok",
        },
        columns: [
            {
                data: null,
                orderable: false,
                render: function (data, type, row, meta) {
                    var pageInfo = $("#table-manajemen-stok").DataTable().page.info();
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
                data: null,
                render: (data) => {
                    return `<span id="view-stok-${data.id}" class="view-stok">${data.stok}</span><input style="width:100px" class="form-control input-stok d-none" id="input-stok-${data.id}" type="number" value="${data.stok}">`
                }
            },
            {
                data: 'action'
            }
        ],
        columnDefs: [
            {
                searchable: false,
                orderable: false,
                targets: 0, // Kolom nomor, dimulai dari 0
            },
        ],
    });

    $("#table-manajemen-stok").on("click", ".tambah-stok", function () {
        let view = document.querySelectorAll('.view-stok')
        let input = document.querySelectorAll('.input-stok')
        view.forEach((a) => {
            a.classList.remove("d-none")
        })
        input.forEach((a) => {
            a.classList.add("d-none")
        })
        let id = $(this).data("id");
        $("#stok_id").val(id)
        let stok = $("#input-stok-" + id).val();
        $("#view-stok-" + id).addClass('d-none');
        $("#input-stok-" + id).removeClass('d-none');
        $("#input-stok-" + id).val(parseInt(stok) + 1);

    })
    $("#table-manajemen-stok").on("click", ".kurangi-stok", function () {
        let view = document.querySelectorAll('.view-stok')
        let input = document.querySelectorAll('.input-stok')
        view.forEach((a) => {
            a.classList.remove("d-none")
        })
        input.forEach((a) => {
            a.classList.add("d-none")
        })
        let id = $(this).data("id");
        $("#stok_id").val(id)
        let stok = $("#input-stok-" + id).val();
        $("#view-stok-" + id).addClass('d-none');
        $("#input-stok-" + id).removeClass('d-none');
        if (stok > 1) {
            $("#input-stok-" + id).val(parseInt(stok) - 1);
        }
    })

    $("#update-stok").on("click", function () {
        let id = $("#stok_id").val();
        let stok = $("#input-stok-" + id).val();
        if (id == "") {
            Swal.fire({
                title: "Warning!",
                text: "Pastikan untuk memilih stok yang akan di perbaharui!",
                imageUrl: "/assets/images/atribut/warning-stok.png",
                imageWidth: 1094,
                imageHeight: 469,
                width: 1100,
                imageAlt: "Warning"
            });
        } else if (stok == "" || stok < 0) {
            Swal.fire("Warning!", "Silahkan Isi Stok!", "warning");
        } else {
            $.ajax({
                data: {
                    stok: stok,
                    _method: "PUT",
                    _token: csrfToken
                },
                url: "/manajemen-stok/" + id,
                type: "POST",
                dataType: 'json',
                success: function (response) {
                    Swal.fire("Success!", response.success, "success");
                    $("#stok_id").val("");
                    table.ajax.reload()
                }
            });
        }
    })
});

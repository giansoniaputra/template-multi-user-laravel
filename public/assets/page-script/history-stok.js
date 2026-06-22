$(document).ready(function () {
    let table = $("#table-history-stok").DataTable({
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
            url: "/dataTablesHistoryStok",
        },
        columns: [
            {
                data: null,
                orderable: false,
                render: function (data, type, row, meta) {
                    var pageInfo = $("#table-history-stok").DataTable().page.info();
                    var index = meta.row + pageInfo.start + 1;
                    return index;
                },
            },
            {
                data: null,
                render: (data) => {
                    if (data.jenis == 'Pengurangan Stok Obat') {
                        return `<span class="text-danger">${data.kegiatan}</span>`
                    } else if (data.jenis == 'Penambahan Stok Obat') {
                        return `<span class="text-success">${data.kegiatan}</span>`
                    } else {
                        return `<span class="text-info">${data.kegiatan}</span>`
                    }
                }
            },
            {
                data: "tanggal",
            },
            {
                data: "jenis",
            },
            {
                data: "jumlah",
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
});

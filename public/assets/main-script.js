NProgress.configure({
    minimum: 0.1, // Minimum percentage progress bar starts at
    easing: 'ease', // CSS easing to use
    speed: 500, // Speed in ms to move the progress bar
    trickle: true, // Turn off to disable the trickling behavior
    trickleSpeed: 200, // How often to trickle, in ms
    showSpinner: true, // Turn off to disable loading spinner
    parent: '.page-content' // Specify this to change the parent container
});
const csrfToken = $("meta[name='csrfToken']").attr("content");
const curDate = $("meta[name='curDate']").attr("content");
let renderFile = (url, element, data = {}, obj = []) => {
    $.ajax({
        data: data
        , url: url
        , type: "GET"
        , dataType: 'json'
        , success: function (response) {
            $(element).html(response.view)
            for (let i = 0; i < obj.length; i++) {
                obj[i]
            }
            $("#total-keuntungan").html(
                new Intl.NumberFormat("id-ID", {
                    style: "currency"
                    , currency: "IDR"
                    , minimumFractionDigits: 0
                    ,
                })
                    .format(response.keuntungan)
                    .replace(/\./g, ",")
            )
        }
    });
}
let renderFileProgress = (url, element, data = {}, obj = []) => {
    NProgress.start()
    $.ajax({
        data: data
        , url: url
        , type: "GET"
        , dataType: 'json'
        , success: function (response) {
            NProgress.done()
            $(element).html(response.view)
            for (let i = 0; i < obj.length; i++) {
                obj[i]
            }
        }
    });
}

let confirmDelete = (nama, url, table) => {
    Swal.fire({
        title: "Masukan Kode Untuk Menghapus!"
        , input: "text"
        , inputAttributes: {
            autocapitalize: "off"
        }
        , showCancelButton: true
        , confirmButtonText: "Hapus"
        , showLoaderOnConfirm: true
        , preConfirm: async (kode) => {
            try {
                $.ajax({
                    data: {
                        _token: csrfToken
                        , kode: kode
                    }
                    , url: "/get_kode"
                    , type: "POST"
                    , dataType: 'json'
                    , success: function (response) {
                        if (response.gagal) {
                            Swal.fire("Warning!", "Kode Salah", "warning");
                        } else {
                            $.ajax({
                                data: {
                                    _method: "DELETE"
                                    , _token: csrfToken
                                    ,
                                }
                                , url: url
                                , type: "POST"
                                , dataType: "json"
                                , success: function (response) {
                                    for (let i = 0; i < obj.length; i++) {
                                        obj[i]
                                    }
                                }
                                ,
                            });
                            table.ajax.reload()
                            Swal.fire("Deleted!", "Data Berhasil Di Hapus", "success");
                        }
                    }
                });
            } catch (error) { }
        }
    });
}

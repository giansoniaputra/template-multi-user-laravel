<!DOCTYPE html>
<html lang="{{ config('app.locale') }}">

<head>
    <meta charset="utf-8" />
    <title>{{ (isset($title)) ? $title. ' | ' . config('app.name') : config('app.name') }}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <meta content="Premium Multipurpose Admin & Dashboard Template" name="description" />
    <meta content="MyraStudio" name="author" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />

    <!-- App favicon -->
    <link rel="shortcut icon" href="/assets/images/favicon.ico">

    <!-- App css -->
    <link href="/assets/css/bootstrap.min.css" rel="stylesheet" type="text/css" />
    <link href="/assets/css/icons.min.css" rel="stylesheet" type="text/css" />
    <link href="/assets/css/theme.min.css" rel="stylesheet" type="text/css" />
    <script src="/assets/js/jquery.min.js"></script>
    <link rel="stylesheet" href="/assets/additional/nprogress.min.css">
    <link rel="stylesheet" href="/assets/additional/sweetalert2.min.css">
    <script src="/assets/additional/nprogress.min.js"></script>
    <script src="/assets/additional/sweetalert2.all.min.js"></script>
    <meta name="csrfToken" content="{{ csrf_token() }}">
    <meta name="curDate" content="{{ curdate() }}">
    <script src="/assets/main-script.js"></script>
    <style>
        .dataTables_filter {
            float: right !important;
            text-align: left !important;
        }

        .can-print {
            display: none;
        }

        @media print {
            .no-print {
                display: none;
            }

            .can-print {
                display: block;
            }
        }

    </style>
    @yield('css_before')
    @yield('js_before')


</head>

<body>
    <input type="hidden" id="pesan" data-pesan="{{ session('pesan') }}">
    <div id="spinner2"></div>
    <div id="layout-wrapper">

        <div class="main-content">

            <header id="page-topbar" class="no-print">
                <div class="navbar-header">
                    <!-- LOGO -->
                    <div class="navbar-brand-box d-flex align-items-left">
                        <a href="/" class="logo">
                            <span>
                                <img src="/assets/images/logo-light.png" alt="" height="28">
                            </span>
                            <i>
                                <img src="/assets/images/logo-small.png" alt="" height="34">
                            </i>
                        </a>

                        <button type="button" class="btn btn-sm mr-2 font-size-16 d-lg-none header-item waves-effect waves-light" data-toggle="collapse" data-target="#topnav-menu-content">
                            <i class="fa fa-fw fa-bars"></i>
                        </button>
                    </div>

                    <div class="d-flex align-items-center">

                        {{-- <div class="dropdown d-none d-sm-inline-block ml-2">
                            <button type="button" class="btn header-item noti-icon waves-effect waves-light" id="page-header-search-dropdown" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                <i class="mdi mdi-magnify"></i>
                            </button>
                            <div class="dropdown-menu dropdown-menu-lg dropdown-menu-right p-0" aria-labelledby="page-header-search-dropdown">

                                <form class="p-3">
                                    <div class="form-group m-0">
                                        <div class="input-group">
                                            <input type="text" class="form-control" placeholder="Search ..." aria-label="Recipient's username">
                                            <div class="input-group-append">
                                                <button class="btn btn-primary" type="submit"><i class="mdi mdi-magnify"></i></button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div> --}}
                        <div class="dropdown d-inline-block ml-2">
                            <button type="button" class="btn header-item waves-effect waves-light" id="page-header-user-dropdown" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                <img class="rounded-circle header-profile-user" src="/assets/images/users/avatar-1.jpg" alt="Header Avatar">
                                <span class="d-none d-sm-inline-block ml-1">{{ auth()->user()->name }}</span>
                                <i class="mdi mdi-chevron-down d-none d-sm-inline-block"></i>
                            </button>
                            <div class="dropdown-menu dropdown-menu-right">
                                <a class="dropdown-item d-flex align-items-center justify-content-between" href="/keluar">
                                    <span>Log Out</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div class="topnav">
                <div class="container-fluid">
                    @include('layouts.headbar')
                </div>
            </div>

            <div class="page-content">
                <div class="container-fluid">
                    <!-- start page title -->
                    <div class="row no-print">
                        <div class="col-12">
                            <div class="page-title-box d-flex align-items-center justify-content-between">
                                <h4 class="mb-0 font-size-18" id="title-page">{{ (isset($title)) ? $title : config('app.name') }}</h4>


                            </div>
                        </div>
                    </div>
                    <!-- end page title -->
                    @yield('container')
                </div> <!-- container-fluid -->
            </div>
            <!-- End Page-content -->

            <footer class="footer">
                <div class="container-fluid">
                    <div class="row">
                        <div class="col-md-6">
                            <div class="text-center text-lg-left">
                                {{ config('app.name') }}
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="text-right d-none d-lg-block">
                                APOTEK
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

        </div>
        <!-- end main content-->

    </div>
    <!-- END layout-wrapper -->
    {{-- MODAL LOGIN --}}
    <div class="modal fade show" id="modal-pengguna" data-backdrop="static" data-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
        <div class="modal-dialog modal-sm modal-dialog-centered" role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="exampleModalCenterTitle">SELAMAT DATANG</h5>
                </div>
                <form action="/masuk" method="POST">
                    @csrf
                    <div class="modal-body">
                        <div class="form-group">
                            <div class="mb-3">
                                <label for="pengguna" class="form-label">Masukan Nama Anda</label>
                                <input type="text" name="pengguna" id="pengguna" class="form-control">
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-info btn-sm">Masuk</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    <!-- Overlay-->
    <div class="menu-overlay"></div>
    <div id="ui-webalerts" class="default"></div>

    <!-- jQuery  -->
    <script src="/assets/js/bootstrap.bundle.min.js"></script>
    <script src="/assets/js/waves.js"></script>
    <script src="/assets/js/simplebar.min.js"></script>

    <!-- Morris Js-->
    <script src="/assets/plugins/morris-js/morris.min.js"></script>
    <!-- Raphael Js-->
    <script src="/assets/plugins/raphael/raphael.min.js"></script>

    <!-- Morris Custom Js-->
    <script src="/assets/pages/dashboard-demo.js"></script>
    @yield('js_link')
    @yield('js_after')
    <script>
        let pesan = $("#pesan").data('pesan')

        if (pesan) {
            Swal.fire("Success!", pesan, "success");
        }

    </script>

    <!-- App js -->
    <script src="/assets/js/theme.js"></script>

</body>

</html>

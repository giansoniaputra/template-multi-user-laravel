<nav class="navbar navbar-light navbar-expand-lg topnav-menu">

    <div class="collapse navbar-collapse" id="topnav-menu-content">
        <ul class="navbar-nav">
            @php
            $menuPermissions = \App\Models\Permission::whereNotNull('menu_name')
            ->whereNull('parent_id')
            ->orderBy('order')
            ->get();
            @endphp

            @foreach($menuPermissions as $menuPermission)
            @if(auth()->check() && auth()->user()->hasPermission($menuPermission->name))
            @if($menuPermission->children->count() > 0)
            <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle arrow-none" href="#" id="topnav-{{ $menuPermission->name }}" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                    <i class="{{ $menuPermission->icon }} mr-2"></i>{{ $menuPermission->menu_name }}
                    <div class="arrow-down"></div>
                </a>
                <div class="dropdown-menu" aria-labelledby="topnav-{{ $menuPermission->name }}">
                    @foreach($menuPermission->children as $childPermission)
                    @if(auth()->user()->hasPermission($childPermission->name))
                    @if($childPermission->children->count() > 0)
                    <div class="dropdown">
                        <a class="dropdown-item dropdown-toggle arrow-none" href="#" id="topnav-{{ $childPermission->name }}" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                            <i class="{{ $childPermission->icon }}">&nbsp;</i>{{ $childPermission->menu_name }}
                            <div class="arrow-down"></div>
                        </a>
                        <div class="dropdown-menu" aria-labelledby="topnav-{{ $childPermission->name }}">
                            @foreach($childPermission->children as $subChildPermission)
                            @if(auth()->user()->hasPermission($subChildPermission->name))
                            @if($subChildPermission->route_name)
                            <a href="{{ route($subChildPermission->route_name) }}" class="dropdown-item">
                                <i class="{{ $subChildPermission->icon }}">&nbsp;</i>{{ $subChildPermission->menu_name }}
                            </a>
                            @else
                            <a href="#" class="dropdown-item">
                                <i class="{{ $subChildPermission->icon }}">&nbsp;</i>{{ $subChildPermission->menu_name }}
                            </a>
                            @endif
                            @endif
                            @endforeach
                        </div>
                    </div>
                    @else
                    @if($childPermission->menu_name !== null)
                    @if($childPermission->route_name)
                    <a href="{{ route($childPermission->route_name) }}" class="dropdown-item">
                        <i class="{{ $childPermission->icon }}">&nbsp;</i>{{ $childPermission->menu_name }}
                    </a>
                    @else
                    <a href="#" class="dropdown-item">
                        <i class="{{ $childPermission->icon }}">&nbsp;</i>{{ $childPermission->menu_name }}
                    </a>
                    @endif
                    @endif
                    @endif
                    @endif
                    @endforeach
                </div>
            </li>
            @else
            <li class="nav-item">
                @if($menuPermission->route_name)
                <a class="nav-link" href="{{ route($menuPermission->route_name) }}">
                    <i class="{{ $menuPermission->icon }} mr-2"></i>{{ $menuPermission->menu_name }}
                </a>
                @else
                <a class="nav-link" href="#">
                    <i class="{{ $menuPermission->icon }} mr-2"></i>{{ $menuPermission->menu_name }}
                </a>
                @endif
            </li>
            @endif
            @endif
            @endforeach

            {{-- @if(auth()->check() && auth()->user()->hasPermission('user.view'))
            <li class="nav-item">
                <a class="nav-link" href="/register">
                    <i class="feather-users mr-2"></i>User
                </a>
            </li>
            @endif --}}

            @if(auth()->check())
            <li class="nav-item">
                <a class="nav-link" href="{{ route('tutorial.download') }}" target="_blank">
                    <i class="feather-download mr-2"></i>Tutorial PDF
                </a>
            </li>
            @endif
        </ul>
    </div>
</nav>

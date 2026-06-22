<?php

if (!function_exists('can')) {
    /**
     * Check if the current user has a specific permission.
     *
     * @param string $permission
     * @return bool
     */
    function can(string $permission): bool
    {
        if (!auth()->check()) {
            return false;
        }
        return auth()->user()->hasPermission($permission);
    }
}

if (!function_exists('has_role')) {
    /**
     * Check if the current user has a specific role.
     *
     * @param string $role
     * @return bool
     */
    function has_role(string $role): bool
    {
        if (!auth()->check()) {
            return false;
        }
        return auth()->user()->hasRole($role);
    }
}

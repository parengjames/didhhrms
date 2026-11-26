<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use App\Models\User;

class EnsureAccountIsActive
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        // Allow unauthenticated requests to continue to auth handling.
        if (!$user) {
            return $next($request);
        }

        // Only active accounts may access protected HRMS pages.
        if ($user->account_status !== User::STATUS_ACTIVE) {
            return redirect()->route('account.pending');
        }

        return $next($request);
    }
}
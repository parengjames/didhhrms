<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsurePasswordChange
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    // Require users with temporary passwords to change them before accessing the HRMS.
    public function handle(Request $request, Closure $next): Response
    {
        // Allow guests to continue to the requested route.
        if (! $request->user()) {
            return $next($request);
        }

        // Redirect users who must change their password.
        if (
            $request->user()->must_change_password &&
            ! $request->routeIs(
                'first-login.password.change',
                'first-login.password.update'
            )
        ) {
            // Redirect users to the correct first-login password change page.
            return redirect()->route('first-login.password.change');
        }

        return $next($request);
    }
}

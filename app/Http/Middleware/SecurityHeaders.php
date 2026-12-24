<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeaders
{
    /**
     * Tambahkan header keamanan pada setiap respons.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');
        $response->headers->set('X-Content-Type-Options', 'nosniff');
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->headers->set('Permissions-Policy', 'geolocation=(self), camera=(), microphone=()');
        $response->headers->set('X-Permitted-Cross-Domain-Policies', 'none');

        if ($request->secure()) {
            $response->headers->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }

        // CSP hanya diterapkan di luar lingkungan lokal.
        //
        // Server pengembangan Vite menyajikan aset dari origin dinamis
        // (mis. http://[::1]:5173). Literal IPv6 tidak valid sebagai host-source
        // CSP, sehingga CSP akan memblokir CSS/skrip aplikasi saat `npm run dev`.
        // Kebijakan ketat ini relevan dan tetap aktif untuk produksi.
        if (! app()->environment('local')) {
            $response->headers->set('Content-Security-Policy', $this->contentSecurityPolicy());
        }

        return $response;
    }

    /**
     * Susun Content-Security-Policy.
     *
     * - script/style 'unsafe-inline' diperlukan untuk skrip deteksi dark-mode inline.
     * - img-src mengizinkan tile OpenStreetMap (Leaflet).
     * - connect-src mengizinkan reverse geocoding Nominatim.
     */
    protected function contentSecurityPolicy(): string
    {
        $directives = [
            "default-src 'self'",
            "base-uri 'self'",
            "form-action 'self'",
            "frame-ancestors 'self'",
            "object-src 'none'",
            "script-src 'self' 'unsafe-inline'",
            "style-src 'self' 'unsafe-inline'",
            "img-src 'self' data: blob: https://tile.openstreetmap.org https://*.tile.openstreetmap.org",
            "font-src 'self' data:",
            "connect-src 'self' https://nominatim.openstreetmap.org",
        ];

        return implode('; ', $directives);
    }
}

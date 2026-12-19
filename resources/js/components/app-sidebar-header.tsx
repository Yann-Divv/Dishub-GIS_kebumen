import { usePage } from '@inertiajs/react';
import { CircleCheck } from 'lucide-react';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
    const page = usePage();
    const isPetugas = page.props.auth?.user?.role === 'petugas';
    const path = new URL(
        page.url,
        typeof window !== 'undefined'
            ? window.location.origin
            : 'http://localhost',
    ).pathname;
    const title =
        breadcrumbs.at(-1)?.title ??
        (path.startsWith('/admin/petugas')
            ? 'Kelola Akun Petugas'
            : path.startsWith('/admin/pengaduan')
              ? 'Detail Pengaduan'
              : path.startsWith('/admin')
                ? isPetugas
                    ? 'Dashboard Petugas'
                    : 'Dashboard Admin'
                : 'Dashboard');

    return (
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center border-b border-border/70 bg-background/90 px-4 backdrop-blur-xl sm:px-6">
            <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                        {title}
                    </p>
                    <p className="hidden text-xs text-muted-foreground sm:block">
                        Ringkasan operasional layanan LPJU
                    </p>
                </div>
                <div className="flex shrink-0 items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
                    <CircleCheck className="size-3.5 text-emerald-500" />
                    <span className="hidden sm:inline">Sistem aktif</span>
                    <span className="sm:hidden">Aktif</span>
                </div>
            </div>
        </header>
    );
}

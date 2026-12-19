import { Link, usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { cn } from '@/lib/utils';
import { dashboard, login } from '@/routes';

const publicNavItems = [
    {
        title: 'Home',
        href: '/home',
    },
    {
        title: 'Dashboard',
        href: dashboard(),
    },
    {
        title: 'Buat Pengaduan',
        href: '/lapor',
    },
    {
        title: 'Cek Pengaduan',
        href: '/lacak',
    },
    {
        title: 'Login',
        href: login(),
    },
];

export function PublicHeader() {
    const { name } = usePage().props;
    const { isCurrentUrl } = useCurrentUrl();

    return (
        <header className="sticky top-0 z-[1000] border-b bg-background/90 backdrop-blur">
            <div className="mx-auto flex min-h-16 max-w-7xl items-center gap-4 px-4 py-2">
                <Link href="/home" className="flex shrink-0 items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                        <AppLogoIcon className="size-5" />
                    </span>
                    <span className="hidden sm:block">
                        <span className="block text-sm font-bold">{name}</span>
                        <span className="block text-xs text-muted-foreground">
                            Layanan LPJU Kebumen
                        </span>
                    </span>
                </Link>

                <nav
                    aria-label="Navigasi utama"
                    className="ml-auto flex items-center gap-1 overflow-x-auto"
                >
                    {publicNavItems.map((item) => (
                        <Button
                            key={item.title}
                            variant={
                                isCurrentUrl(item.href) ? 'secondary' : 'ghost'
                            }
                            size="sm"
                            className={cn(
                                'shrink-0',
                                item.title === 'Login' &&
                                    'border border-input bg-background',
                            )}
                            asChild
                        >
                            <Link href={item.href}>{item.title}</Link>
                        </Button>
                    ))}
                </nav>
            </div>
        </header>
    );
}

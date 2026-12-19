import { Link, usePage } from '@inertiajs/react';
import { ClipboardList, LayoutGrid, MapPinned, UsersRound } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/types';

const footerNavItems: NavItem[] = [
    {
        title: 'Buat Pengaduan',
        href: '/lapor',
        icon: MapPinned,
    },
    {
        title: 'Lacak Pengaduan',
        href: '/lacak',
        icon: ClipboardList,
    },
];

export function AppSidebar() {
    const { auth } = usePage().props;
    const isAdmin = auth.user?.role === 'admin';
    const isPetugas = auth.user?.role === 'petugas';
    const mainNavItems: NavItem[] =
        isAdmin || isPetugas
            ? [
                  {
                      title: isAdmin ? 'Dashboard Admin' : 'Dashboard Petugas',
                      href: '/admin',
                      icon: LayoutGrid,
                  },
                  ...(isAdmin
                      ? [
                            {
                                title: 'Kelola Akun Petugas',
                                href: '/admin/petugas',
                                icon: UsersRound,
                            },
                        ]
                      : []),
              ]
            : [{ title: 'Dashboard', href: '/dashboard', icon: LayoutGrid }];

    return (
        <Sidebar
            collapsible="icon"
            variant="sidebar"
            className="border-r border-sidebar-border/70"
        >
            <SidebarHeader className="px-3 py-4">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild className="h-12">
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="px-1">
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter className="gap-3 px-2 pb-3">
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}

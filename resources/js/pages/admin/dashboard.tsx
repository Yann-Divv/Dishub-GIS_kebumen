import { Head, Link, router } from '@inertiajs/react';
import {
    CircleCheck,
    CircleX,
    ClipboardList,
    Clock3,
    SearchCheck,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { useEffect, useState, type SubmitEvent } from 'react';
import type { CSSProperties } from 'react';
import { ComplaintStatusBadge } from '@/components/complaint-status-badge';
import LpjuMap from '@/components/map/lazy-lpju-map';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { KATEGORI, STATUS_META } from '@/lib/constants';
import { fetchJson } from '@/lib/geo';
import type { ComplaintStatus, MapComplaint, Paginated } from '@/types';

interface Row {
    id: number;
    ticket_number: string;
    category: string;
    address: string;
    status: ComplaintStatus;
    created_at: string;
    kecamatan?: { nama: string } | null;
    assigned_petugas?: { id: number; name: string } | null;
}

interface Overview {
    total: number;
    active: number;
    completed: number;
    unassigned: number;
    petugas: number;
}

interface Props {
    readonly complaints: Paginated<Row>;
    readonly stats: Partial<Record<ComplaintStatus, number>>;
    readonly overview: Overview;
    readonly isAdmin: boolean;
    readonly staffWorkload: {
        id: number;
        name: string;
        active_assignments_count: number;
    }[];
    readonly filters: { status?: string; search?: string };
}

const STATUSES = Object.keys(STATUS_META) as ComplaintStatus[];

export default function AdminDashboard({
    complaints,
    stats,
    overview,
    isAdmin,
    staffWorkload,
    filters,
}: Readonly<Props>) {
    const [markers, setMarkers] = useState<MapComplaint[]>([]);
    const [search, setSearch] = useState(filters.search ?? '');
    // Marker peta ikut berubah saat filter status berubah (tanpa reload halaman)
    useEffect(() => {
        const qs = filters.status ? `?status=${filters.status}` : '';
        fetchJson<MapComplaint[]>(`/api/peta/pengaduan${qs}`)
            .then(setMarkers)
            .catch(() => setMarkers([]));
    }, [filters.status]);

    const go = (params: { status?: string; search?: string }) => {
        const clean = Object.fromEntries(
            Object.entries(params).filter(([, v]) => v),
        );
        router.get('/admin', clean, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const onSearch = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        go({ status: filters.status, search });
    };

    return (
        <>
            <Head title={isAdmin ? 'Dashboard Admin' : 'Dashboard Petugas'} />

            <main className="w-full max-w-none space-y-5 p-3 sm:p-5 lg:p-6">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        {isAdmin ? 'Dashboard Admin' : 'Dashboard Petugas'}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Pantau pengaduan dan perkembangan penanganan LPJU.
                    </p>
                </div>

                {isAdmin ? (
                    <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        <OverviewCard
                            label="Diterima"
                            value={stats.diterima ?? 0}
                            icon={ClipboardList}
                            color={STATUS_META.diterima.color}
                        />
                        <OverviewCard
                            label="Verifikasi"
                            value={stats.verifikasi ?? 0}
                            icon={SearchCheck}
                            color={STATUS_META.verifikasi.color}
                        />
                        <OverviewCard
                            label="Dikerjakan"
                            value={stats.dikerjakan ?? 0}
                            icon={Clock3}
                            color={STATUS_META.dikerjakan.color}
                        />
                        <OverviewCard
                            label="Selesai"
                            value={stats.selesai ?? 0}
                            icon={CircleCheck}
                            color={STATUS_META.selesai.color}
                        />
                        <OverviewCard
                            label="Ditolak"
                            value={stats.ditolak ?? 0}
                            icon={CircleX}
                            color={STATUS_META.ditolak.color}
                        />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <OverviewCard
                            label="Total Tugas Saya"
                            value={overview.total}
                            icon={ClipboardList}
                            color={STATUS_META.diterima.color}
                        />
                        <OverviewCard
                            label="Aktif Ditangani"
                            value={overview.active}
                            icon={Clock3}
                            color={STATUS_META.dikerjakan.color}
                        />
                        <OverviewCard
                            label="Pengaduan Selesai"
                            value={overview.completed}
                            icon={CircleCheck}
                            color={STATUS_META.selesai.color}
                        />
                    </div>
                )}

                {isAdmin && staffWorkload.length > 0 && (
                    <Card className="border-border/70 shadow-sm">
                        <CardContent className="p-4">
                            <h2 className="mb-4 text-sm font-semibold">
                                Beban Tugas Petugas
                            </h2>
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                {staffWorkload.map((staff) => (
                                    <div
                                        key={staff.id}
                                        className="flex items-center justify-between rounded-xl border border-border/70 bg-muted/30 p-3 text-sm"
                                    >
                                        <span>{staff.name}</span>
                                        <span className="rounded-full bg-background px-2 py-1 text-xs font-semibold">
                                            {staff.active_assignments_count}{' '}
                                            tugas aktif
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Peta */}
                <Card className="overflow-hidden border-border/70 shadow-sm">
                    <div className="flex items-center justify-between border-b px-4 py-3">
                        <div>
                            <h2 className="text-sm font-semibold">
                                Peta Pengaduan
                            </h2>
                            <p className="text-xs text-muted-foreground">
                                Lokasi laporan berdasarkan filter aktif
                            </p>
                        </div>
                    </div>
                    <CardContent className="p-0">
                        <LpjuMap
                            complaints={markers}
                            detailHref={
                                isAdmin
                                    ? (id) => `/admin/pengaduan/${id}`
                                    : undefined
                            }
                            className="h-[360px] rounded-none border-0 lg:h-[420px]"
                        />
                    </CardContent>
                </Card>

                {/* Filter & pencarian */}
                <div className="flex flex-col gap-3 rounded-xl border border-border/70 bg-card p-3 shadow-sm md:flex-row md:items-center md:justify-between">
                    <Tabs
                        value={filters.status ?? 'all'}
                        onValueChange={(v) =>
                            go({
                                status: v === 'all' ? undefined : v,
                                search: filters.search,
                            })
                        }
                    >
                        <TabsList className="h-auto w-full flex-wrap justify-start bg-muted/60 md:w-auto">
                            <TabsTrigger value="all">Semua</TabsTrigger>
                            {STATUSES.map((s) => (
                                <TabsTrigger key={s} value={s}>
                                    {STATUS_META[s].label}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </Tabs>

                    <form onSubmit={onSearch} className="flex gap-2">
                        <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari tiket / alamat…"
                            className="bg-background md:w-64"
                        />
                        <Button type="submit">Cari</Button>
                    </form>
                </div>

                {/* Tabel */}
                <Card className="overflow-hidden border-border/70 shadow-sm">
                    <div className="flex items-center justify-between border-b px-4 py-3">
                        <div>
                            <h2 className="text-sm font-semibold">
                                Daftar Pengaduan
                            </h2>
                            <p className="text-xs text-muted-foreground">
                                {complaints.total} laporan ditemukan
                            </p>
                        </div>
                    </div>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <Table className="min-w-[760px]">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Tiket</TableHead>
                                        <TableHead>Kategori</TableHead>
                                        <TableHead>Alamat</TableHead>
                                        {isAdmin && (
                                            <TableHead>Petugas</TableHead>
                                        )}
                                        <TableHead>Status</TableHead>
                                        <TableHead>Tanggal</TableHead>
                                        <TableHead className="text-right">
                                            Aksi
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {complaints.data.map((row) => (
                                        <TableRow key={row.id}>
                                            <TableCell className="font-mono text-xs">
                                                {row.ticket_number}
                                            </TableCell>
                                            <TableCell>
                                                {KATEGORI[row.category] ??
                                                    row.category}
                                            </TableCell>
                                            <TableCell className="max-w-xs truncate">
                                                {row.address}
                                            </TableCell>
                                            {isAdmin && (
                                                <TableCell>
                                                    {row.assigned_petugas
                                                        ?.name ??
                                                        'Belum ditugaskan'}
                                                </TableCell>
                                            )}
                                            <TableCell>
                                                <ComplaintStatusBadge
                                                    status={row.status}
                                                />
                                            </TableCell>
                                            <TableCell className="text-xs text-muted-foreground">
                                                {new Date(
                                                    row.created_at,
                                                ).toLocaleDateString('id-ID')}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    asChild
                                                >
                                                    <Link
                                                        href={`/admin/pengaduan/${row.id}`}
                                                    >
                                                        Detail
                                                    </Link>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                    {complaints.data.length === 0 && (
                                        <TableRow>
                                            <TableCell
                                                colSpan={isAdmin ? 7 : 6}
                                                className="py-10 text-center text-muted-foreground"
                                            >
                                                Tidak ada data.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>

                        <div className="flex items-center justify-between p-4 text-sm">
                            <span className="text-muted-foreground">
                                Halaman {complaints.current_page} /{' '}
                                {complaints.last_page} · {complaints.total} data
                            </span>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={!complaints.prev_page_url}
                                    onClick={() =>
                                        complaints.prev_page_url &&
                                        router.get(
                                            complaints.prev_page_url,
                                            {},
                                            {
                                                preserveState: true,
                                                preserveScroll: true,
                                            },
                                        )
                                    }
                                >
                                    Sebelumnya
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={!complaints.next_page_url}
                                    onClick={() =>
                                        complaints.next_page_url &&
                                        router.get(
                                            complaints.next_page_url,
                                            {},
                                            {
                                                preserveState: true,
                                                preserveScroll: true,
                                            },
                                        )
                                    }
                                >
                                    Berikutnya
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </>
    );
}

function OverviewCard({
    label,
    value,
    icon: Icon,
    color,
}: Readonly<{
    label: string;
    value: number;
    icon: ComponentType<{ className?: string }>;
    color?: string;
}>) {
    return (
        <div
            className="status-card-glow h-full"
            style={
                color
                    ? ({ '--status-glow': color } as CSSProperties)
                    : undefined
            }
        >
            <Card className="h-full overflow-hidden border-0 bg-card shadow-sm">
                <CardContent className="flex h-full items-center justify-between p-4">
                    <div>
                        <p className="text-xs font-medium text-muted-foreground">
                            {label}
                        </p>
                        <p className="mt-2 text-3xl font-semibold tracking-tight">
                            {value}
                        </p>
                    </div>
                    <div
                        className="flex size-11 items-center justify-center rounded-xl"
                        style={
                            color
                                ? { backgroundColor: `${color}18`, color }
                                : undefined
                        }
                    >
                        <Icon className="size-5" />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

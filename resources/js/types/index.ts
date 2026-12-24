export type * from './auth';
export type * from './navigation';
export type * from './ui';
export type ComplaintStatus =
    | 'diterima'
    | 'verifikasi'
    | 'dikerjakan'
    | 'selesai'
    | 'ditolak';
export interface MapComplaint {
    id: number;
    ticket_number: string;
    category: string;
    status: ComplaintStatus;
    latitude: number;
    longitude: number;
    address: string;
    created_at: string;
}
export type ComplaintActivityType = 'dibuat' | 'status' | 'penugasan';
export interface ComplaintActivity {
    id: number;
    tipe: ComplaintActivityType;
    status_dari: ComplaintStatus | null;
    status_ke: ComplaintStatus | null;
    catatan: string | null;
    meta: {
        dari: number | null;
        dari_nama: string | null;
        ke: number | null;
        ke_nama: string | null;
    } | null;
    created_at: string;
    user?: { name: string } | null;
}
export interface ComplaintDetail extends MapComplaint {
    lamp_type: string | null;
    assigned_to?: number | null;
    assigned_petugas?: { id: number; name: string } | null;
    reporter_name: string;
    reporter_phone?: string | null;
    description: string;
    photo_path: string | null;
    kecamatan?: { nama: string } | null;
    lpju?: { kode: string; alamat: string } | null;
    activities: ComplaintActivity[];
}
export interface Paginated<T> {
    data: T[];
    current_page: number;
    last_page: number;
    total: number;
    prev_page_url: string | null;
    next_page_url: string | null;
}

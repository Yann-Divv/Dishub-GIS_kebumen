<?php

namespace App\Enums;

enum ComplaintStatus: string
{
    case Diterima = 'diterima';
    case Verifikasi = 'verifikasi';
    case Dikerjakan = 'dikerjakan';
    case Selesai = 'selesai';
    case Ditolak = 'ditolak';

    public function label(): string
    {
        return match ($this) {
            self::Diterima => 'Diterima',
            self::Verifikasi => 'Verifikasi',
            self::Dikerjakan => 'Dikerjakan',
            self::Selesai => 'Selesai',
            self::Ditolak => 'Ditolak',
        };
    }

    /**
     * Status tujuan yang sah dari status saat ini (aturan state machine).
     *
     * @return array<int, self>
     */
    public function allowedTransitions(): array
    {
        return match ($this) {
            self::Diterima => [self::Verifikasi, self::Ditolak],
            self::Verifikasi => [self::Dikerjakan, self::Ditolak],
            self::Dikerjakan => [self::Selesai],
            self::Selesai => [],
            self::Ditolak => [],
        };
    }

    public function canTransitionTo(self $to): bool
    {
        return in_array($to, $this->allowedTransitions(), true);
    }
}

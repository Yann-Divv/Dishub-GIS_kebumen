<?php

namespace App\Enums;

enum ComplaintActivityType: string
{
    case Dibuat = 'dibuat';
    case Status = 'status';
    case Penugasan = 'penugasan';

    public function label(): string
    {
        return match ($this) {
            self::Dibuat => 'Pengaduan dibuat',
            self::Status => 'Perubahan status',
            self::Penugasan => 'Perubahan penugasan',
        };
    }
}

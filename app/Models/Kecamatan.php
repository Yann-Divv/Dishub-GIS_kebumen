<?php

namespace App\Models;

use App\Support\Geo;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Kecamatan extends Model
{
    protected $fillable = ['nama', 'latitude', 'longitude'];

    protected function casts(): array
    {
        return ['latitude' => 'float', 'longitude' => 'float'];
    }

    /**
     * Kecamatan terdekat dari sebuah titik koordinat.
     * Dipakai sebagai cadangan saat pengaduan tidak berada dekat tiang LPJU mana pun.
     */
    public static function nearestTo(float $latitude, float $longitude): ?self
    {
        return static::query()
            ->whereNotNull('latitude')
            ->whereNotNull('longitude')
            ->get()
            ->sortBy(fn (self $kecamatan) => Geo::distanceMeters(
                $latitude,
                $longitude,
                (float) $kecamatan->latitude,
                (float) $kecamatan->longitude,
            ))
            ->first();
    }

    /** @return HasMany<LpjuTiang, $this> */
    public function lpjus(): HasMany
    {
        return $this->hasMany(LpjuTiang::class);
    }

    /** @return HasMany<Complaint, $this> */
    public function complaints(): HasMany
    {
        return $this->hasMany(Complaint::class);
    }
}

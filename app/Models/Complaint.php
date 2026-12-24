<?php

namespace App\Models;

use App\Enums\ComplaintStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

/**
 * @property ComplaintStatus $status
 */
class Complaint extends Model
{
    protected $fillable = [
        'ticket_number', 'user_id', 'kecamatan_id', 'lpju_id',
        'reporter_name', 'reporter_phone', 'category', 'lamp_type', 'description',
        'address', 'latitude', 'longitude', 'photo_path',
        'status', 'handled_by', 'assigned_to', 'resolved_at',
    ];

    protected function casts(): array
    {
        return [
            'status' => ComplaintStatus::class,
            'latitude' => 'float',
            'longitude' => 'float',
            'resolved_at' => 'datetime',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (Complaint $complaint) {
            $complaint->ticket_number ??= 'LPJU-'.now()->format('ymd').'-'.strtoupper(Str::random(5));
        });
    }

    /** @return BelongsTo<Kecamatan, $this> */
    public function kecamatan(): BelongsTo
    {
        return $this->belongsTo(Kecamatan::class);
    }

    /** @return BelongsTo<LpjuTiang, $this> */
    public function lpju(): BelongsTo
    {
        return $this->belongsTo(LpjuTiang::class, 'lpju_id');
    }

    /** @return BelongsTo<User, $this> */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /** @return BelongsTo<User, $this> */
    public function handler(): BelongsTo
    {
        return $this->belongsTo(User::class, 'handled_by');
    }

    /** @return BelongsTo<User, $this> */
    public function assignedPetugas(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

    /** @return HasMany<ComplaintActivity, $this> */
    public function activities(): HasMany
    {
        return $this->hasMany(ComplaintActivity::class)->oldest();
    }
}

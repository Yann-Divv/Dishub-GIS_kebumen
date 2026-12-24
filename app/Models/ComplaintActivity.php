<?php

namespace App\Models;

use App\Enums\ComplaintActivityType;
use App\Enums\ComplaintStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ComplaintActivity extends Model
{
    protected $fillable = [
        'complaint_id', 'user_id', 'tipe',
        'status_dari', 'status_ke', 'catatan', 'meta',
    ];

    /**
     * Kolom internal yang tidak boleh ikut serialisasi ke klien publik.
     *
     * @var list<string>
     */
    protected $hidden = ['complaint_id', 'user_id'];

    protected function casts(): array
    {
        return [
            'tipe' => ComplaintActivityType::class,
            'status_dari' => ComplaintStatus::class,
            'status_ke' => ComplaintStatus::class,
            'meta' => 'array',
        ];
    }

    /** @return BelongsTo<Complaint, $this> */
    public function complaint(): BelongsTo
    {
        return $this->belongsTo(Complaint::class);
    }

    /** @return BelongsTo<User, $this> */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}

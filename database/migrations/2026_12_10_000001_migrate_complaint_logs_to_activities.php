<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Pindahkan riwayat dari complaint_logs ke complaint_activities,
     * lalu hapus tabel lama. Semua baris lama bertipe "status".
     */
    public function up(): void
    {
        if (Schema::hasTable('complaint_logs')) {
            DB::table('complaint_logs')->orderBy('id')->chunkById(500, function ($rows) {
                $now = now();

                DB::table('complaint_activities')->insert(
                    collect($rows)->map(fn ($row) => [
                        'complaint_id' => $row->complaint_id,
                        'user_id' => $row->user_id,
                        'tipe' => 'status',
                        'status_dari' => $row->status_dari,
                        'status_ke' => $row->status_ke,
                        'catatan' => $row->catatan,
                        'meta' => null,
                        'created_at' => $row->created_at ?? $now,
                        'updated_at' => $row->updated_at ?? $now,
                    ])->all()
                );
            });
        }

        Schema::dropIfExists('complaint_logs');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::create('complaint_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('complaint_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('status_dari', 20)->nullable();
            $table->string('status_ke', 20);
            $table->text('catatan')->nullable();
            $table->timestamps();
        });
    }
};

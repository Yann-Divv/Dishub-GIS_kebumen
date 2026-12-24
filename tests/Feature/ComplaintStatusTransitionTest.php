<?php

namespace Tests\Feature;

use App\Enums\ComplaintStatus;
use App\Enums\UserRole;
use App\Models\Complaint;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ComplaintStatusTransitionTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_advance_status_through_allowed_transition(): void
    {
        $admin = User::factory()->create(['role' => UserRole::Admin->value]);
        $complaint = $this->createComplaint();

        $this->actingAs($admin)
            ->patch(route('admin.pengaduan.status', $complaint), [
                'status' => ComplaintStatus::Verifikasi->value,
            ])
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $this->assertSame(ComplaintStatus::Verifikasi, $complaint->fresh()->status);

        $this->assertDatabaseHas('complaint_activities', [
            'complaint_id' => $complaint->id,
            'tipe' => 'status',
            'status_dari' => ComplaintStatus::Diterima->value,
            'status_ke' => ComplaintStatus::Verifikasi->value,
        ]);
    }

    public function test_status_cannot_jump_over_the_workflow(): void
    {
        $admin = User::factory()->create(['role' => UserRole::Admin->value]);
        $complaint = $this->createComplaint();

        $this->actingAs($admin)
            ->patch(route('admin.pengaduan.status', $complaint), [
                'status' => ComplaintStatus::Selesai->value,
            ])
            ->assertSessionHasErrors('status');

        $this->assertSame(ComplaintStatus::Diterima, $complaint->fresh()->status);
    }

    public function test_final_status_cannot_be_changed(): void
    {
        $admin = User::factory()->create(['role' => UserRole::Admin->value]);
        $complaint = $this->createComplaint(['status' => ComplaintStatus::Selesai]);

        $this->actingAs($admin)
            ->patch(route('admin.pengaduan.status', $complaint), [
                'status' => ComplaintStatus::Dikerjakan->value,
            ])
            ->assertSessionHasErrors('status');

        $this->assertSame(ComplaintStatus::Selesai, $complaint->fresh()->status);
    }

    private function createComplaint(array $attributes = []): Complaint
    {
        return Complaint::query()->create([
            'reporter_name' => 'Warga Kebumen',
            'category' => 'lampu_mati',
            'description' => 'Lampu jalan sudah mati selama beberapa malam.',
            'address' => 'Jalan Merdeka',
            'latitude' => -7.6667,
            'longitude' => 109.65,
            ...$attributes,
        ]);
    }
}

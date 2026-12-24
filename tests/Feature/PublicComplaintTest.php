<?php

namespace Tests\Feature;

use App\Enums\ComplaintStatus;
use App\Models\Complaint;
use App\Models\Kecamatan;
use App\Models\LpjuTiang;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicComplaintTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_root_page_redirects_to_home(): void
    {
        $this->get('/')
            ->assertRedirect(route('home'));
    }

    public function test_public_pages_render_the_landing_page_and_complaint_form(): void
    {
        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('welcome'));

        $this->get(route('report'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('lapor/index'));
    }

    public function test_a_resident_can_submit_a_complaint_without_logging_in(): void
    {
        $kecamatan = Kecamatan::query()->create([
            'nama' => 'Kebumen',
            'latitude' => -7.6667,
            'longitude' => 109.65,
        ]);
        $pole = LpjuTiang::query()->create([
            'kode' => 'LPJU-TEST-1',
            'kecamatan_id' => $kecamatan->id,
            'alamat' => 'Jalan Merdeka',
            'latitude' => -7.6667,
            'longitude' => 109.65,
        ]);

        $response = $this->post(route('pengaduan.store'), [
            'reporter_name' => 'Warga Kebumen',
            'reporter_phone' => null,
            'category' => 'lampu_mati',
            'lamp_type' => 'led',
            'description' => 'Lampu jalan sudah mati selama beberapa malam.',
            'address' => 'Jalan Merdeka',
            'latitude' => -7.6667,
            'longitude' => 109.65,
        ]);

        $response->assertSessionHasNoErrors();
        $complaint = Complaint::query()->firstOrFail();

        $this->assertGuest();
        $this->assertNull($complaint->user_id);
        $this->assertSame($pole->id, $complaint->lpju_id);
        $this->assertSame('led', $complaint->lamp_type);
        $this->assertSame(ComplaintStatus::Diterima, $complaint->status);
        $this->assertDatabaseHas('complaint_activities', [
            'complaint_id' => $complaint->id,
            'tipe' => 'dibuat',
            'status_ke' => ComplaintStatus::Diterima->value,
        ]);
        $response->assertRedirect(route('pengaduan.lacak', $complaint->ticket_number));
    }

    public function test_a_complaint_falls_back_to_the_nearest_kecamatan_without_a_nearby_pole(): void
    {
        $near = Kecamatan::query()->create([
            'nama' => 'Gombong',
            'latitude' => -7.6114844719753,
            'longitude' => 109.52072300091,
        ]);
        $far = Kecamatan::query()->create([
            'nama' => 'Mirit',
            'latitude' => -7.7850476502042,
            'longitude' => 109.79349700017,
        ]);

        $response = $this->post(route('pengaduan.store'), [
            'reporter_name' => 'Warga Kebumen',
            'category' => 'lampu_mati',
            'lamp_type' => 'led',
            'description' => 'Lampu jalan sudah mati selama beberapa malam.',
            'address' => 'Jalan Merdeka',
            'latitude' => -7.6115,
            'longitude' => 109.5207,
        ]);

        $response->assertSessionHasNoErrors();
        $complaint = Complaint::query()->firstOrFail();

        $this->assertNull($complaint->lpju_id);
        $this->assertSame($near->id, $complaint->kecamatan_id);
        $this->assertNotSame($far->id, $complaint->kecamatan_id);
    }

    public function test_a_complaint_requires_a_supported_lamp_type(): void
    {
        $response = $this->post(route('pengaduan.store'), [
            'reporter_name' => 'Warga Kebumen',
            'category' => 'lampu_mati',
            'lamp_type' => 'halogen',
            'description' => 'Lampu jalan sudah mati selama beberapa malam.',
            'address' => 'Jalan Merdeka',
            'latitude' => -7.6667,
            'longitude' => 109.65,
        ]);

        $response->assertSessionHasErrors('lamp_type');
        $this->assertDatabaseCount('complaints', 0);
    }

    public function test_duplicate_check_rejects_coordinates_outside_the_service_area(): void
    {
        $response = $this->getJson(route('api.peta.duplikat', [
            'lat' => 0,
            'lng' => 0,
            'category' => 'lampu_mati',
        ]));

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['lat', 'lng']);
    }

    public function test_duplicate_check_rejects_unknown_categories(): void
    {
        $response = $this->getJson(route('api.peta.duplikat', [
            'lat' => -7.6667,
            'lng' => 109.65,
            'category' => 'unknown',
        ]));

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['category']);
    }

    public function test_duplicate_check_finds_active_complaints_inside_the_radius(): void
    {
        Complaint::query()->create([
            'reporter_name' => 'Warga Kebumen',
            'category' => 'lampu_mati',
            'description' => 'Lampu jalan sudah mati selama beberapa malam.',
            'address' => 'Jalan Merdeka',
            'latitude' => -7.6667,
            'longitude' => 109.6501,
            'status' => ComplaintStatus::Diterima,
        ]);

        $response = $this->getJson(route('api.peta.duplikat', [
            'lat' => -7.6667,
            'lng' => 109.65,
            'category' => 'lampu_mati',
        ]));

        $response->assertOk()
            ->assertJsonPath('count', 1)
            ->assertJsonPath('items.0.jarak', 11);
    }

    public function test_security_headers_are_attached_to_public_responses(): void
    {
        $response = $this->get(route('home'));

        $response->assertOk()
            ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
        $this->assertStringContainsString(
            "default-src 'self'",
            (string) $response->headers->get('Content-Security-Policy'),
        );
    }

    public function test_tracking_a_complaint_hides_reporter_and_staff_identifiers(): void
    {
        $complaint = Complaint::query()->create([
            'reporter_name' => 'Warga Kebumen',
            'reporter_phone' => '08123456789',
            'category' => 'lampu_mati',
            'description' => 'Lampu jalan sudah mati selama beberapa malam.',
            'address' => 'Jalan Merdeka',
            'latitude' => -7.6667,
            'longitude' => 109.65,
            'status' => ComplaintStatus::Diterima,
        ]);
        $complaint->activities()->create([
            'tipe' => 'dibuat',
            'status_ke' => ComplaintStatus::Diterima,
            'catatan' => 'Pengaduan diterima dari warga.',
        ]);

        $this->get(route('pengaduan.lacak', $complaint->ticket_number))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('lapor/lacak')
                ->missing('complaint.reporter_name')
                ->missing('complaint.reporter_phone')
                ->missing('complaint.handled_by')
                ->missing('complaint.user_id')
                ->missing('complaint.activities.0.user_id')
                ->missing('complaint.activities.0.complaint_id'));
    }

    public function test_tracking_endpoint_is_rate_limited(): void
    {
        for ($i = 0; $i < 30; $i++) {
            $this->get(route('pengaduan.lacak', 'LPJU-000000-XXXXX'))->assertOk();
        }

        $this->get(route('pengaduan.lacak', 'LPJU-000000-XXXXX'))->assertStatus(429);
    }
}

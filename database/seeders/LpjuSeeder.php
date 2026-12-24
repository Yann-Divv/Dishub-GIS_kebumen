<?php

namespace Database\Seeders;

use App\Models\Kecamatan;
use App\Models\LpjuTiang;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class LpjuSeeder extends Seeder
{
    /**
     * 26 kecamatan Kabupaten Kebumen beserta koordinat pusatnya.
     * Sumber: dataset Laravel Nusa (mengacu Kepmendagri No. 300.2.2-2138 Tahun 2025),
     * sumber data yang sama juga dipakai petanusa.web.id.
     *
     * @var array<string, array{float, float}>
     */
    private const KECAMATAN = [
        'Ayah' => [-7.7121298199131, 109.41836578921],
        'Buayan' => [-7.6784552563968, 109.46969775713],
        'Puring' => [-7.7335066548419, 109.52499646275],
        'Petanahan' => [-7.7345697255637, 109.59273611248],
        'Klirong' => [-7.7370410789966, 109.63387240689],
        'Buluspesantren' => [-7.7541143870614, 109.67852906582],
        'Ambal' => [-7.7679368613995, 109.73708064527],
        'Mirit' => [-7.7850476502042, 109.79349700017],
        'Prembun' => [-7.7032528625362, 109.79774522286],
        'Kutowinangun' => [-7.6991850642891, 109.74571092991],
        'Alian' => [-7.6289146564283, 109.70763955315],
        'Kebumen' => [-7.682438198596, 109.6811153486],
        'Pejagoan' => [-7.6275802872181, 109.6420069175],
        'Sruweng' => [-7.6428018884513, 109.61142254497],
        'Adimulyo' => [-7.6747314176086, 109.55810087327],
        'Kuwarasan' => [-7.6608995480585, 109.51136600394],
        'Rowokele' => [-7.6004403723099, 109.4450355883],
        'Sempor' => [-7.5495188133782, 109.51101643969],
        'Gombong' => [-7.6114844719753, 109.52072300091],
        'Karanganyar' => [-7.6116542921479, 109.56711125679],
        'Karanggayam' => [-7.5476186081443, 109.61628073144],
        'Sadang' => [-7.5045515941642, 109.72593574546],
        'Bonorowo' => [-7.7575050195381, 109.81596337469],
        'Padureso' => [-7.6324378209055, 109.78762441351],
        'Poncowarno' => [-7.6579600148772, 109.74897577646],
        'Karangsambung' => [-7.5722856618042, 109.70170945422],
    ];

    public function run(): void
    {
        // Akun admin untuk login
        User::firstOrCreate(
            ['email' => 'admin@kebumen.test'],
            ['name' => 'Admin LPJU', 'password' => Hash::make('password'), 'role' => 'admin']
        );

        // Seluruh kecamatan di Kabupaten Kebumen (data resmi + koordinat pusat).
        foreach (self::KECAMATAN as $nama => [$latitude, $longitude]) {
            Kecamatan::updateOrCreate(
                ['nama' => $nama],
                ['latitude' => $latitude, 'longitude' => $longitude],
            );
        }

        $kecamatan = Kecamatan::query()->where('nama', 'Kebumen')->firstOrFail();

        // Data dummy tiang LPJU di sekitar pusat Kebumen
        for ($i = 1; $i <= 100; $i++) {
            LpjuTiang::create([
                'kode' => 'LPJU-KBM-'.str_pad((string) $i, 4, '0', STR_PAD_LEFT),
                'kecamatan_id' => $kecamatan->id,
                'alamat' => "Jl. Contoh No. {$i}, Kebumen",
                'latitude' => -7.6667 + (rand(-400, 400) / 10000),
                'longitude' => 109.6500 + (rand(-400, 400) / 10000),
                'kondisi' => collect(['normal', 'normal', 'normal', 'rusak', 'mati'])->random(),
            ]);
        }
    }
}

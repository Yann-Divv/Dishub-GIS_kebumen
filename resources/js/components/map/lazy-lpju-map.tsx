import { type ComponentType, useEffect, useState } from 'react';
import type { LpjuMapProps } from '@/components/map/lpju-map';
import { cn } from '@/lib/utils';

/**
 * Memuat peta Leaflet hanya di sisi klien.
 *
 * Leaflet mengakses `window` saat modulnya dievaluasi sehingga tidak boleh
 * di-import statis pada proses SSR (akan memunculkan "window is not defined").
 * Komponen ini menunda import dinamis sampai benar-benar berjalan di browser.
 */
export default function LazyLpjuMap(props: LpjuMapProps) {
    const [Map, setMap] = useState<ComponentType<LpjuMapProps> | null>(null);

    useEffect(() => {
        let active = true;

        void import('@/components/map/lpju-map').then((module) => {
            if (active) {
                setMap(() => module.default);
            }
        });

        return () => {
            active = false;
        };
    }, []);

    if (!Map) {
        // Placeholder dengan dimensi sama agar tidak terjadi pergeseran tata letak.
        return (
            <div
                className={cn(
                    'relative overflow-hidden rounded-xl border bg-muted',
                    props.className,
                )}
            />
        );
    }

    return <Map {...props} />;
}

import { UserCog } from 'lucide-react';
import { ComplaintStatusBadge } from '@/components/complaint-status-badge';
import { STATUS_META } from '@/lib/constants';
import type { ComplaintActivity } from '@/types';

function dotColor(activity: ComplaintActivity): string {
    if (activity.tipe === 'penugasan') return '#64748b';
    return activity.status_ke ? STATUS_META[activity.status_ke].color : '#64748b';
}

function description(activity: ComplaintActivity): string | null {
    if (activity.tipe === 'penugasan') {
        const target = activity.meta?.ke_nama;
        return target ? `Ditugaskan kepada ${target}` : 'Penugasan dikosongkan';
    }
    return activity.catatan;
}

export function ComplaintTimeline({ activities }: { activities: ComplaintActivity[] }) {
    return (
        <ol className="relative ml-2 space-y-5 border-l pl-6">
            {activities.map((activity) => (
                <li key={activity.id} className="relative">
                    <span
                        className="absolute -left-[31px] top-1 h-3 w-3 rounded-full ring-4 ring-background"
                        style={{ background: dotColor(activity) }}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                        {activity.tipe === 'penugasan' ? (
                            <span className="inline-flex items-center gap-1 text-sm font-medium">
                                <UserCog className="size-4" /> Penugasan
                            </span>
                        ) : (
                            activity.status_ke && <ComplaintStatusBadge status={activity.status_ke} />
                        )}
                        <time className="text-xs text-muted-foreground">
                            {new Date(activity.created_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}
                        </time>
                    </div>
                    {description(activity) && <p className="mt-1 text-sm">{description(activity)}</p>}
                    <p className="text-xs text-muted-foreground">oleh {activity.user?.name ?? 'Sistem'}</p>
                </li>
            ))}
        </ol>
    );
}

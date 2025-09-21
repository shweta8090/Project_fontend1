import { cn } from '@/lib/utils'


export default function ServiceCard({ title, desc, icon, className }: { title: string, desc: string, icon?: React.ReactNode, className?: string }) {
return (
<div className={cn('group rounded-2xl border border-slate-200 p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg', className)}>
<div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
{icon}
</div>
<h3 className="text-lg font-semibold">{title}</h3>
<p className="mt-1 text-sm text-slate-600">{desc}</p>
</div>
)
}
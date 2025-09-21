export default function SectionHeading({ kicker, title, subtitle }: { kicker?: string, title: string, subtitle?: string }) {
return (
<div className="mx-auto max-w-3xl text-center">
{kicker && <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand-600">{kicker}</p>}
<h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
{subtitle && <p className="mt-2 text-slate-600">{subtitle}</p>}
</div>
)
}
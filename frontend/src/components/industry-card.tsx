export default function IndustryCard({
  title,
  points,
}: {
  title: string
  points: string[]
}) {
  return (
    <div className="rounded-2xl border border-slate-200 p-5 shadow-sm bg-white hover:shadow-md transition">
      <h3 className="text-lg font-semibold mb-3 text-slate-900">{title}</h3>
      <ul className="list-disc list-inside space-y-1 text-slate-700">
        {points.map((point, idx) => (
          <li key={idx}>{point}</li>
        ))}
      </ul>
    </div>
  )
}

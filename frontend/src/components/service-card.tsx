

type ServiceCardProps = {
  title: string;
  desc: string;
  icon: React.ReactNode;
};

export default function ServiceCard({ title, desc, icon }: ServiceCardProps) {
  return (
    <div className="group rounded-xl bg-slate-900 p-6 shadow-md transition hover:shadow-lg hover:-translate-y-1 border border-slate-800">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-md">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white group-hover:text-fuchsia-400 transition">
        {title}
      </h3>
      <p className="mt-2 text-slate-400">{desc}</p>
    </div>
  );
}


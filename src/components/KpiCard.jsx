export default function KpiCard({ title, value }) {
    return (
        <div
            className="
        bg-slate-900/70
        backdrop-blur-xl
        border border-cyan-500/20
        rounded-3xl
        p-5
        shadow-lg
        hover:scale-105
        transition
      "
        >
            <p className="text-slate-400 text-sm">
                {title}
            </p>

            <h2 className="text-3xl font-bold text-cyan-300 mt-3">
                {value}
            </h2>
        </div>
    );
}
export default function ConfidenceMeter() {
    const metrics = [
        {
            label: "Prediction Confidence",
            value: 92,
            color: "bg-cyan-500",
        },
        {
            label: "Data Quality",
            value: 88,
            color: "bg-emerald-500",
        },
        {
            label: "Reliability",
            value: 91,
            color: "bg-blue-500",
        },
        {
            label: "Risk Assessment",
            value: 74,
            color: "bg-yellow-500",
        },
    ];

    return (
        <div className="bg-slate-900/70 border border-cyan-500/20 rounded-3xl p-6">
            <h2 className="text-2xl font-bold text-cyan-300 mb-6">
                AI Confidence Meter
            </h2>

            <div className="space-y-5">
                {metrics.map((item) => (
                    <div key={item.label}>
                        <div className="flex justify-between mb-2">
                            <span>{item.label}</span>
                            <span>{item.value}%</span>
                        </div>

                        <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                            <div
                                className={`${item.color} h-full rounded-full`}
                                style={{ width: `${item.value}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default function ScenarioCard({ scenario }) {
    const borderColors = {
        cyan: "border-cyan-500/30",
        red: "border-red-500/30",
        amber: "border-yellow-500/30",
        emerald: "border-emerald-500/30",
    };

    return (
        <div
            className={`
        bg-slate-900/70
        backdrop-blur-xl
        rounded-3xl
        border
        p-5
        hover:scale-105
        transition-all
        duration-300
        ${borderColors[scenario.color]}
      `}
        >
            <h2 className="text-xl font-bold text-white mb-5">
                {scenario.name}
            </h2>

            <div className="space-y-3 text-sm">
                <Metric
                    label="Occupancy"
                    value={`${scenario.occupancy}%`}
                />

                <Metric
                    label="Waiting Time"
                    value={`${scenario.waitingTime} min`}
                />

                <Metric
                    label="Doctors Needed"
                    value={scenario.doctors}
                />

                <Metric
                    label="Required Beds"
                    value={scenario.beds}
                />

                <Metric
                    label="Financial Impact"
                    value={scenario.financial}
                />

                <Metric
                    label="Stress Level"
                    value={`${scenario.stress}%`}
                />

                <Metric
                    label="AI Confidence"
                    value={`${scenario.confidence}%`}
                />

                <Metric
                    label="Risk Level"
                    value={scenario.risk}
                />
            </div>
        </div>
    );
}

function Metric({ label, value }) {
    return (
        <div className="flex justify-between">
            <span className="text-slate-400">
                {label}
            </span>

            <span className="text-white font-semibold">
                {value}
            </span>
        </div>
    );
}
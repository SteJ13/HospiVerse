export default function ResilienceScore() {
    const score = 84;

    return (
        <div className="bg-slate-900/70 border border-cyan-500/20 rounded-3xl p-6">
            <h2 className="text-2xl font-bold text-cyan-300 mb-4">
                Hospital Resilience Score
            </h2>

            <div className="text-center mb-6">
                <div className="text-6xl font-bold text-emerald-400">
                    {score}
                </div>

                <div className="text-slate-400">
                    out of 100
                </div>
            </div>

            <div className="space-y-3">
                <div className="bg-slate-800 p-3 rounded-xl">
                    ✓ Add 10 ICU Beds
                </div>

                <div className="bg-slate-800 p-3 rounded-xl">
                    ✓ Increase Night Shift Staffing
                </div>

                <div className="bg-slate-800 p-3 rounded-xl">
                    ✓ Transfer 5 Patients to Ward B
                </div>
            </div>
        </div>
    );
}
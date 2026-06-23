export default function AICommandCenter() {
    return (
        <div>
            <h1 className="text-5xl font-bold mb-8">
                AI Command Center
            </h1>

            <div className="bg-slate-900/70 border border-cyan-500/20 rounded-3xl p-6">
                <div className="mb-6">
                    <div className="bg-cyan-500/20 p-4 rounded-xl">
                        Why is Emergency overloaded?
                    </div>
                </div>

                <div className="bg-slate-800 p-5 rounded-xl">
                    Emergency patient arrivals increased
                    by 22% during evening peak hours.

                    <br />
                    <br />

                    Recommended Actions:

                    <ul className="mt-3 list-disc ml-6">
                        <li>Move 10 patients to Ward B</li>
                        <li>Deploy 2 additional doctors</li>
                        <li>Open backup triage desk</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
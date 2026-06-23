import { scenarios } from "../data/scenarios";
import ScenarioCard from "../components/ScenarioCard";

export default function FutureEngine() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-5xl font-bold">
                    Multi-Future Intelligence Engine
                </h1>

                <p className="text-slate-400 mt-2">
                    Compare multiple hospital futures
                    before making decisions
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                {scenarios.map((scenario) => (
                    <ScenarioCard
                        key={scenario.name}
                        scenario={scenario}
                    />
                ))}
            </div>
        </div>
    );
}
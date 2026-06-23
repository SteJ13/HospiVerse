import { scenarios } from "../data/scenarios";

export default function FutureEngine() {
    return (
        <div>
            <h1 className="text-5xl font-bold mb-8">
                Multi-Future Intelligence Engine
            </h1>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
                {scenarios.map((item) => (
                    <div
                        key={item.name}
                        className="
              bg-slate-900/70
              border border-cyan-500/20
              rounded-3xl
              p-5
            "
                    >
                        <h2 className="text-cyan-300 text-xl font-semibold mb-4">
                            {item.name}
                        </h2>

                        <div className="space-y-2">
                            <p>Occupancy: {item.occupancy}</p>
                            <p>Wait Time: {item.wait}</p>
                            <p>Doctors: {item.doctors}</p>
                            <p>Stress: {item.stress}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
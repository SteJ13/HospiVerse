import { useHospitalData } from "../context/HospitalContext";

export default function AICommandCenter() {
    const { hospitalData } = useHospitalData();
    const totalBeds = hospitalData.reduce(
        (sum, h) => sum + Number(h.beds),
        0
    );

    const occupiedBeds = hospitalData.reduce(
        (sum, h) => sum + Number(h.occupied),
        0
    );

    const occupancyRate =
        ((occupiedBeds / totalBeds) * 100).toFixed(1);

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

                    <div className="bg-slate-800 p-5 rounded-xl mb-5">
                        <h3 className="font-bold text-cyan-300 mb-3">
                            Dataset Summary
                        </h3>

                        <p>Total Hospitals: {hospitalData.length}</p>

                        <p>Total Beds: {totalBeds}</p>

                        <p>Occupied Beds: {occupiedBeds}</p>

                        <p>Occupancy Rate: {occupancyRate}%</p>
                    </div>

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
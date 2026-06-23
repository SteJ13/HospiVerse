import KpiCard from "../components/KpiCard";
import AdmissionsChart from "../components/AdmissionsChart";

import { dashboardStats } from "../data/dashboardData";
import { admissionsData } from "../data/chartData";
import ConfidenceMeter from "../components/ConfidenceMeter";
import ResilienceScore from "../components/ResilienceScore";
import { useHospitalData } from "../context/HospitalContext";

export default function Dashboard() {
    const { hospitalData } = useHospitalData();

    const totalBeds = hospitalData.reduce(
        (sum, hospital) => sum + Number(hospital.beds),
        0
    );

    const occupiedBeds = hospitalData.reduce(
        (sum, hospital) =>
            sum + Number(hospital.occupied),
        0
    );

    const availableBeds =
        totalBeds - occupiedBeds;

    const occupancyPercent =
        totalBeds > 0
            ? ((occupiedBeds / totalBeds) * 100).toFixed(0)
            : 0;

    const liveStats = [
        {
            title: "Current Patients",
            value: occupiedBeds.toLocaleString(),
        },
        {
            title: "Available Beds",
            value: availableBeds.toLocaleString(),
        },
        {
            title: "Occupied Beds",
            value: occupiedBeds.toLocaleString(),
        },
        {
            title: "ICU Occupancy",
            value: `${occupancyPercent}%`,
        },
        {
            title: "Emergency Queue",
            value: "47",
        },
        {
            title: "Waiting Time",
            value: "22 min",
        },
        {
            title: "Resilience Score",
            value: "84",
        },
        {
            title: "Stress Index",
            value: "61",
        },
    ];

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-5xl font-bold text-white">
                    Hospital Command Center
                </h1>

                <p className="text-slate-400 mt-2">
                    Real-time operational intelligence
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                {liveStats.map((item) => (
                    <KpiCard
                        key={item.title}
                        title={item.title}
                        value={item.value}
                    />
                ))}
            </div>

            <AdmissionsChart data={admissionsData} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <ConfidenceMeter />
                <ResilienceScore />
            </div>
        </div>
    );
}
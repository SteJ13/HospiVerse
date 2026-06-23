import KpiCard from "../components/KpiCard";
import AdmissionsChart from "../components/AdmissionsChart";

import { dashboardStats } from "../data/dashboardData";
import { admissionsData } from "../data/chartData";
import ConfidenceMeter from "../components/ConfidenceMeter";
import ResilienceScore from "../components/ResilienceScore";

export default function Dashboard() {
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

            <div className="grid grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                {dashboardStats.map((item) => (
                    <KpiCard
                        key={item.title}
                        title={item.title}
                        value={item.value}
                    />
                ))}
            </div>

            <AdmissionsChart data={admissionsData} />
            <div className="grid lg:grid-cols-2 gap-6 mt-8">
                <ConfidenceMeter />
                <ResilienceScore />
            </div>
        </div>
    );
}
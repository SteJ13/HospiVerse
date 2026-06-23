import {
    ResponsiveContainer,
    AreaChart,
    Area,
    CartesianGrid,
    XAxis,
    Tooltip,
} from "recharts";

export default function AdmissionsChart({ data }) {
    return (
        <div className="bg-slate-900/70 border border-cyan-500/20 rounded-3xl p-5">
            <h2 className="text-xl font-semibold mb-4 text-cyan-300">
                Admissions Trend
            </h2>

            <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={data}>
                    <CartesianGrid stroke="#1e293b" />
                    <XAxis dataKey="day" />
                    <Tooltip />
                    <Area
                        type="monotone"
                        dataKey="admissions"
                        stroke="#22d3ee"
                        fill="#22d3ee33"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
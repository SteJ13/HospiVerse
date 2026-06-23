import { hospitals } from "../data/hospitals";

export default function BedIntelligence() {
    return (
        <div>
            <h1 className="text-5xl font-bold mb-8">
                Bed Intelligence Center
            </h1>

            <div className="overflow-hidden rounded-3xl border border-cyan-500/20">
                <table className="w-full">
                    <thead className="bg-slate-900">
                        <tr>
                            <th className="p-4 text-left">
                                Hospital
                            </th>
                            <th className="p-4 text-left">
                                City
                            </th>
                            <th className="p-4">
                                Beds
                            </th>
                            <th className="p-4">
                                Occupied
                            </th>
                            <th className="p-4">
                                Available
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {hospitals.map((hospital) => (
                            <tr
                                key={hospital.name}
                                className="border-t border-slate-800"
                            >
                                <td className="p-4">
                                    {hospital.name}
                                </td>

                                <td className="p-4">
                                    {hospital.city}
                                </td>

                                <td className="p-4 text-center">
                                    {hospital.beds}
                                </td>

                                <td className="p-4 text-center">
                                    {hospital.occupied}
                                </td>

                                <td className="p-4 text-center text-emerald-400">
                                    {hospital.beds -
                                        hospital.occupied}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
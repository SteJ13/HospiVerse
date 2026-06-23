import { useState } from "react";
import { hospitals } from "../data/hospitals";

import CSVUploader from "../components/CSVUploader";
import DownloadSampleButton from "../components/DownloadSampleButton";
import { useHospitalData } from "../context/HospitalContext";


export default function BedIntelligence() {
    const {
        hospitalData,
        setHospitalData,
    } = useHospitalData();
    return (
        <div>
            <h1 className="text-5xl font-bold mb-8">
                Bed Intelligence Center
            </h1>

            <div className="flex gap-4 mb-6">
                <CSVUploader
                    onDataLoaded={(data) =>
                        setHospitalData(data)
                    }
                />

                <DownloadSampleButton />
            </div>

            <div className="md:hidden text-xs text-slate-400 mb-2">
                ← Swipe horizontally to view all columns →
            </div>
            <div className="overflow-x-auto rounded-3xl border border-cyan-500/20">
                <table className="w-full min-w-[700px] text-sm">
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
                        {hospitalData.map((hospital) => (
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
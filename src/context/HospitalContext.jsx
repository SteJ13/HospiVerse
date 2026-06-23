import { createContext, useContext, useState } from "react";
import { hospitals as defaultHospitals } from "../data/hospitals";

const HospitalContext = createContext();

export function HospitalProvider({ children }) {
    const [hospitalData, setHospitalData] =
        useState(defaultHospitals);

    return (
        <HospitalContext.Provider
            value={{
                hospitalData,
                setHospitalData,
            }}
        >
            {children}
        </HospitalContext.Provider>
    );
}

export function useHospitalData() {
    return useContext(HospitalContext);
}
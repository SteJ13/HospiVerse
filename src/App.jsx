import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import BedIntelligence from "./pages/BedIntelligence";
import FutureEngine from "./pages/FutureEngine";
import SimulationLab from "./pages/SimulationLab";
import NotificationBell from "./components/NotificationBell";
import AICommandCenter from "./pages/AICommandCenter";

function App() {
    return (
        <BrowserRouter>
            <div className="flex bg-slate-950 text-white min-h-screen">
                <Sidebar />

                <main className="flex-1 p-6 overflow-auto">
                    <NotificationBell />
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/beds" element={<BedIntelligence />} />
                        <Route path="/future" element={<FutureEngine />} />
                        <Route path="/simulation" element={<SimulationLab />} />
                        <Route
                            path="/ai-command"
                            element={<AICommandCenter />}
                        />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
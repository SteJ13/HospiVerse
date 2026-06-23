import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import { Menu } from "lucide-react";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import BedIntelligence from "./pages/BedIntelligence";
import FutureEngine from "./pages/FutureEngine";
import SimulationLab from "./pages/SimulationLab";
import NotificationBell from "./components/NotificationBell";
import AICommandCenter from "./pages/AICommandCenter";

function App() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <BrowserRouter>
            <div className="bg-slate-950 text-white min-h-screen md:flex">
                {/* Desktop Sidebar */}
                <Sidebar />

                {/* Mobile Header */}
                <div
                    className="
    md:hidden
    flex
    items-center
    justify-between
    p-4
    border-b
    border-slate-800
    sticky
    top-0
    z-[60]
    bg-slate-950
  "
                >
                    <h1 className="text-cyan-400 text-xl font-bold">
                        HospiVerse
                    </h1>

                    <button
                        onClick={() => setMobileMenuOpen(true)}
                        className="p-2 rounded-lg bg-slate-800"
                    >
                        <Menu size={24} />
                    </button>
                </div>

                {/* Mobile Drawer */}
                {mobileMenuOpen && (
                    <div className="fixed inset-0 z-50 bg-black/60">
                        <div className="w-72 h-full bg-slate-900">
                            <Sidebar
                                mobile
                                onClose={() => setMobileMenuOpen(false)}
                            />
                        </div>
                    </div>
                )}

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
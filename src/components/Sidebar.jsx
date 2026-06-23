import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    BedDouble,
    BrainCircuit,
    Activity,
} from "lucide-react";

const menu = [
    {
        name: "Dashboard",
        icon: LayoutDashboard,
        path: "/",
    },
    {
        name: "Bed Intelligence",
        icon: BedDouble,
        path: "/beds",
    },
    {
        name: "Future Engine",
        icon: BrainCircuit,
        path: "/future",
    },
    {
        name: "Simulation Lab",
        icon: Activity,
        path: "/simulation",
    },
    {
        name: "AI Command Center",
        icon: BrainCircuit,
        path: "/ai-command"
    }
];

export default function Sidebar() {
    return (
        <aside className="w-72 border-r border-cyan-900/40 bg-slate-900">
            <div className="p-6">
                <h1 className="text-2xl font-bold text-cyan-400">
                    HospiVerse
                </h1>

                <p className="text-slate-400 text-sm mt-2">
                    Intelligent Hospital OS
                </p>
            </div>

            <nav className="px-4">
                {menu.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 mb-3 p-3 rounded-xl transition ${isActive
                                    ? "bg-cyan-500/20 text-cyan-300"
                                    : "hover:bg-slate-800 text-slate-300"
                                }`
                            }
                        >
                            <Icon size={20} />
                            {item.name}
                        </NavLink>
                    );
                })}
            </nav>
        </aside>
    );
}
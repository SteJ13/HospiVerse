import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    BedDouble,
    BrainCircuit,
    Activity,
    X,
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
        path: "/ai-command",
    },
];

export default function Sidebar({
    mobile = false,
    onClose,
}) {
    return (
        <aside
            className={`
        ${mobile
                    ? "block w-full"
                    : "hidden md:block w-72"
                }
        border-r
        border-cyan-900/40
        bg-slate-900
        h-screen
      `}
        >
            {/* Mobile Close Button */}
            {mobile && (
                <div className="flex justify-end p-4">
                    <button
                        onClick={onClose}
                        className="
              p-2
              rounded-lg
              bg-slate-800
              hover:bg-slate-700
              transition
            "
                    >
                        <X size={20} />
                    </button>
                </div>
            )}

            {/* Logo */}
            <div className="px-6 pb-6">
                <h1 className="text-2xl font-bold text-cyan-400">
                    HospiVerse
                </h1>

                <p className="text-slate-400 text-sm mt-2">
                    Intelligent Hospital OS
                </p>
            </div>

            {/* Navigation */}
            <nav className="px-4">
                {menu.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            onClick={() => {
                                if (mobile && onClose) {
                                    onClose();
                                }
                            }}
                            className={({ isActive }) =>
                                `flex items-center gap-3 mb-3 p-3 rounded-xl transition ${isActive
                                    ? "bg-cyan-500/20 text-cyan-300"
                                    : "hover:bg-slate-800 text-slate-300"
                                }`
                            }
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}
            </nav>
        </aside>
    );
}
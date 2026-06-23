import { useState, useEffect, useRef } from "react";
import { Bell } from "lucide-react";

export default function NotificationBell() {
    const [open, setOpen] = useState(false);

    const containerRef = useRef(null);

    const notifications = [
        {
            id: 1,
            message: "Emergency surge detected",
            severity: "high",
        },
        {
            id: 2,
            message: "Doctor unavailable",
            severity: "medium",
        },
        {
            id: 3,
            message: "Equipment maintenance due",
            severity: "low",
        },
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="fixed top-6 right-6 z-50"
        >
            {/* Bell Button */}
            <button
                onClick={() => setOpen(!open)}
                className="
          relative
          bg-slate-900
          border
          border-cyan-500/20
          rounded-full
          p-3
          hover:bg-slate-800
          transition-all
          duration-200
          shadow-lg
        "
            >
                <Bell
                    size={22}
                    className="text-white"
                />

                <span
                    className="
            absolute
            -top-1
            -right-1
            bg-red-500
            text-white
            text-xs
            w-5
            h-5
            rounded-full
            flex
            items-center
            justify-center
          "
                >
                    {notifications.length}
                </span>
            </button>

            {/* Notification Panel */}
            {open && (
                <div
                    className="
            absolute
            top-16
            right-0
            w-80
            bg-slate-900
            border
            border-cyan-500/20
            rounded-2xl
            p-4
            shadow-2xl
          "
                >
                    <h3
                        className="
              text-cyan-300
              font-bold
              text-lg
              mb-4
            "
                    >
                        Live Alerts
                    </h3>

                    <div className="space-y-3">
                        {notifications.map((item) => (
                            <div
                                key={item.id}
                                className="
                  bg-slate-800
                  rounded-xl
                  p-3
                  hover:bg-slate-700
                  transition
                "
                            >
                                <p className="text-white">
                                    {item.message}
                                </p>

                                <span
                                    className={`
                    text-xs
                    mt-1
                    inline-block
                    ${item.severity === "high"
                                            ? "text-red-400"
                                            : item.severity === "medium"
                                                ? "text-yellow-400"
                                                : "text-green-400"
                                        }
                  `}
                                >
                                    {item.severity.toUpperCase()}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
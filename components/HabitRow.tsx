"use client";

import { useState } from "react";
import { DayToggle } from "@/components/DayToggle";

const DAYS = ["L", "M", "X", "J", "V", "S", "D"] as const;
type DayLetter = typeof DAYS[number];

type HabitRowProps = {
    icon: string; //emoji
    name: string;
};

export default function HabitRow({ icon, name }: HabitRowProps) {
    const [checks, setChecks] = useState<boolean[]>(Array(7).fill(false));

    function toggle(i: number) {
        setChecks((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
    }

    const completed = checks.filter(Boolean).length;

    return (
        <div className="grid grid-cols-[2rem,1fr,auto] items-center gap-4 py-3 px-4 rounded-2x1 border bg-white">
            <div className="text-xl select-none">{icon}</div>
            <div className="text-sm sm:text-base text-zinc-900">{name}</div>
            <div className="flex items-center gap-2">
                {DAYS.map((d, i) => (
                    <DayToggle key={i} label={d} checked={checks[i]} onToggle={() => toggle(i)} />  
                ))}
                <span className="ml-2 w-12 text-right text-xs text-zinc-500">{completed}/7</span>
            </div>
        </div>
    );
}
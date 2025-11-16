"use client";

type Props = {
    checked: boolean;
    onToggle: () => void;
    label: string; // L, M, X, J, V, S, D
};

export function DayToggle({ checked, onToggle, label }: Props) {
    return (
        <button 
            type="button"
            aria-label={`Marcar ${label}`}
            aria-pressed={checked}
            onClick={onToggle}
            className={
                "h-8 w-8 rounded-full border flex items-center justify-center text-sm transition" + 
                (checked
                    ? "bg-zinc-900 text-white border-zinc-900"
                    : "bg-white text-zinc-500 border-zinc-300 hover:bg-zinc-50")
            }
        >
            {checked ? "✓" : label}
        </button>
    )
}
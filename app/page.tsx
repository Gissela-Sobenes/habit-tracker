import HabitRow from "@/components/HabitRow";

const HABITS = [
  {icon: "📖", name: "Leer 20 min"},
  {icon: "💧", name: "Beber 2L de agua"},
  {icon: "🏃‍♀️", name: "Correr 30 min"},
]

export default function Page() {
  return (
    <main className="min-h-dvh bg-zinc-50">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <header className="mb-8">
          <h1 className="text-2xl font-light tracking-tight">Habit Tracker</h1>
          <p className="text-sm text-zinc-500">MVP - UI estática</p>
        </header>

        <div className="space-y-3">
          {HABITS.map((h) => (
            <HabitRow key={h.name} icon={h.icon} name={h.name} />
          ))}
        </div>
      </div>
    </main>
  );
}
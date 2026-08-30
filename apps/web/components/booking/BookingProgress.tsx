const steps = ["Date", "Details", "Add-ons", "Payment", "Confirmation"];

export function BookingProgress({ current }: { current: number }) {
  return (
    <ol className="flex flex-wrap gap-2">
      {steps.map((step, index) => (
        <li
          key={step}
          className={`rounded-panel px-3 py-2 text-sm font-semibold ${
            index === current ? "bg-baja-cactus text-white" : "bg-slate-100 text-slate-700"
          }`}
        >
          {index + 1}. {step}
        </li>
      ))}
    </ol>
  );
}

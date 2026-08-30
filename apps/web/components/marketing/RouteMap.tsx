export function RouteMap({ route }: { route: string }) {
  const hasMapbox = Boolean(process.env.NEXT_PUBLIC_MAPBOX_TOKEN);

  return (
    <div className="rounded-panel border border-slate-200 bg-white p-5">
      <p className="text-sm font-semibold uppercase tracking-wide text-baja-sea">Route</p>
      <h2 className="mt-2 text-2xl font-bold">{route}</h2>
      <p className="mt-3 text-slate-700">
        {hasMapbox
          ? "Mapbox token detected. Replace this placeholder with the interactive route map implementation."
          : "Mapbox is not configured. This placeholder avoids claiming a live map integration."}
      </p>
    </div>
  );
}

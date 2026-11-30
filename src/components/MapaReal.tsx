import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

const EspiaMap = lazy(() => import("./EspiaMap"));

function Carregando() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-muted text-xs text-muted-foreground">
      Carregando mapa de Belém…
    </div>
  );
}

export function MapaReal({ compact = false }: { compact?: boolean }) {
  return (
    <ClientOnly fallback={<Carregando />}>
      <Suspense fallback={<Carregando />}>
        <EspiaMap compact={compact} />
      </Suspense>
    </ClientOnly>
  );
}

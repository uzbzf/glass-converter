import { cacheLife } from "next/cache";
import { Suspense } from "react";
import { ConverterPanel } from "@/components/converter/ConverterPanel";
import { fetchExchangeRates, RATES_REVALIDATE_SECONDS } from "@/lib/rates";
import type { RatesApiResponse } from "@/types/currency";

async function getCachedInitialRates(): Promise<RatesApiResponse | null> {
  "use cache";

  try {
    const data = await fetchExchangeRates();
    cacheLife({
      stale: RATES_REVALIDATE_SECONDS,
      revalidate: RATES_REVALIDATE_SECONDS,
      expire: 3600,
    });
    return data;
  } catch {
    cacheLife("minutes");
    return null;
  }
}

async function ConverterLoader() {
  const initialData = await getCachedInitialRates();
  return <ConverterPanel initialData={initialData} />;
}

export default function HomePage() {
  return (
    <div className="relative min-h-dvh flex flex-col overflow-hidden">
      {/* Объёмная графитовая подложка с мягким янтарным отблеском для преломления стекла */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden ambient-backdrop"
      >
        <div className="ambient-bloom ambient-bloom-titanium" />
        <div className="ambient-bloom ambient-bloom-amber" />
        <div className="ambient-bloom ambient-bloom-graphite" />
      </div>

      <main className="relative z-10 flex-1 flex flex-col justify-start sm:justify-center pwa-safe-shell">
        <Suspense fallback={<ConverterPanel initialData={null} />}>
          <ConverterLoader />
        </Suspense>
      </main>
    </div>
  );
}

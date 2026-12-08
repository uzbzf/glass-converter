import { NextResponse } from "next/server";
import { fetchExchangeRates, RATES_REVALIDATE_SECONDS } from "@/lib/rates";
import type { RatesApiErrorResponse, RatesApiResponse } from "@/types/currency";

export async function GET(
  request: Request
): Promise<NextResponse<RatesApiResponse | RatesApiErrorResponse>> {
  const url = new URL(request.url);
  const isManualRefresh = url.searchParams.get("refresh") === "1";

  try {
    const data = await fetchExchangeRates();

    const cacheHeader = isManualRefresh
      ? "no-store"
      : `public, s-maxage=${RATES_REVALIDATE_SECONDS}, stale-while-revalidate=60`;

    return NextResponse.json(data, {
      status: 200,
      headers: {
        "Cache-Control": cacheHeader,
      },
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Не удалось получить актуальные курсы валют. Попробуйте обновить позже.",
      },
      { status: 502 }
    );
  }
}

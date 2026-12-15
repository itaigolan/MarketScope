import { twelveDataApiService } from "@/app/server/services/twelveDataApiService";
import { Interval } from "@/types/Interval";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (request: NextRequest) => {
  const { searchParams } = new URL(request.url);
  const ticker = searchParams.get("ticker");
  const interval = searchParams.get("interval");

  if (!interval || !ticker) {
    return NextResponse.json(
      {
        message: "The ticker and interval are required",
      },
      { status: 400 },
    );
  }

//   const candles = await twelveDataApiService.fetchTimeSeries(ticker, interval as Interval);

  return NextResponse.json(
    {
      message: `Hello from the stocks API! ticker:${ticker} interval:${interval}`,
    },
    { status: 200 },
  );
};

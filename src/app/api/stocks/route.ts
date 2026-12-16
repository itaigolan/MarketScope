import { twelveDataApiService } from "@/app/server/services/twelveDataApiService";
import { TimeFrame } from "@/types/timeFrame";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (request: NextRequest) => {
  const { searchParams } = new URL(request.url);
  const ticker = searchParams.get("ticker");
  const timeframe = searchParams.get("timeframe");

  if (!timeframe || !ticker) {
    return NextResponse.json(
      {
        message: "The ticker and timeframe are required",
      },
      { status: 400 },
    );
  }

  if (!Object.values(TimeFrame).some((value) => value === timeframe)) {
    return NextResponse.json(
      { message: "The timeframe is invalid" },
      { status: 400 },
    );
  }

  try {
    const candles = await twelveDataApiService.fetchTimeSeries(
      ticker,
      timeframe as TimeFrame,
    );

    candles.sort((a, b) => a.datetime.localeCompare(b.datetime));

    return NextResponse.json(
      {
        candles,
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: "Error fetching data from Twelve Data API",
        error: (error as Error).message,
      },
      { status: 500 },
    );
  }
};

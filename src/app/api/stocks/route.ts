import { twelveDataApiService } from "@/app/server/services/twelveDataApiService";
import { TimeFrame } from "@/types/timeFrame";
import { calculateStockStatistics } from "@/util/calculateStockStatistics";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (request: NextRequest): Promise<NextResponse> => {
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

    if (candles.length === 0) {
      return NextResponse.json(
        {
          message: "No data found for the given ticker and timeframe",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        stockData: {
          candles,
          tickerSymbol: ticker,
          timeframe: timeframe,
          stockStatistics: calculateStockStatistics(candles),
        },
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

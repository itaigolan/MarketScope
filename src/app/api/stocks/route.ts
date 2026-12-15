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

  return NextResponse.json(
    {
      message: `Hello from the stocks API! ticker:${ticker} timeframe:${timeframe}`,
    },
    { status: 200 },
  );
};

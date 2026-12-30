import { Candle } from "@/types/candle";
import { TimeFrame } from "@/types/timeFrame";
import { formatDateTime, getStartDate } from "@/util/date";
import { getSafeUrl } from "@/util/url";

const API_KEY = process.env.TWELVE_DATA_API_KEY;
const BASE_URL = "https://api.twelvedata.com/time_series";

type TwelveDataResponse = {
  meta: {
    symbol: string;
    interval: string;
    currency?: string;
    exchange_timezone?: string;
  };
  values: TwelveDataCandle[];
  status?: string;
  code?: number;
  message?: string;
};

type TwelveDataCandle = {
  datetime: string;
  open: string;
  high: string;
  low: string;
  close: string;
  volume?: string;
};

// Convert value data from Twelve data api to a candle
const normalizeValue = (value: TwelveDataCandle): Candle => {
  return {
    datetime: value.datetime,
    open: Number(value.open),
    high: Number(value.high),
    low: Number(value.low),
    close: Number(value.close),
    volume: value.volume ? Number(value.volume) : undefined,
  };
};

export const twelveDataApiService = {
  // Query twelve data's timeseries api and return the data back as a list of candles
  fetchTimeSeries: async (
    symbol: string,
    timeFrame: TimeFrame,
    endDate: Date = new Date(),
  ): Promise<Candle[]> => {
    if (!API_KEY) {
      throw new Error("TWELVE_DATA_API_KEY is not configured");
    }

    const params = new URLSearchParams({
      symbol,
      start_date: formatDateTime(getStartDate(endDate, timeFrame)),
      end_date: formatDateTime(endDate),
      interval: "1day",
      timezone: "UTC",
      apikey: API_KEY,
    });

    const requestUrl = `${BASE_URL}?${params}`;
    console.log(getSafeUrl(requestUrl));
    const response = await fetch(requestUrl);

    if (!response.ok) {
      throw new Error(
        `Twelve Data request failed for ${symbol}: ${response.status}`,
      );
    }

    const data = (await response.json()) as TwelveDataResponse;

    if (data.status === "error") {
      throw new Error(
        `Twelve Data error for ${symbol}: ${data.message ?? "Unknown error"}`,
      );
    }

    if (!data.values?.length) {
      throw new Error(`No market data returned for ${symbol}`);
    }

    return data.values
      .map(normalizeValue)
      .sort((a, b) => a.datetime.localeCompare(b.datetime));
  },
};

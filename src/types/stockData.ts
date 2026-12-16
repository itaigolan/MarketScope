import { Candle } from "./candle";
import { TimeFrame } from "./timeFrame";

export type StockData = {
    tickerSymbol: string;
    timeframe: TimeFrame;
    candles: Candle[];
}
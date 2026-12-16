import { Candle } from "./candle";
import { StockStatistics } from "./stockStatistics";
import { TimeFrame } from "./timeFrame";

export type StockData = {
    tickerSymbol: string;
    timeframe: TimeFrame;
    candles: Candle[];
    stockStatistics: StockStatistics;
}
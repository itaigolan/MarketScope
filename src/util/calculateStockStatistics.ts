import { Candle } from "@/types/candle";
import { StockStatistics } from "@/types/stockStatistics";

export const calculateStockStatistics = (candleData: Candle[]): StockStatistics => {
    if(candleData.length === 0) {
        throw new Error("Candle data is empty. Cannot calculate stock statistics.");
    }

    const startingPrice = candleData[0].open;
    const currentPrice = candleData[candleData.length - 1].close;
    const percentageChange = ((currentPrice - startingPrice) / startingPrice) * 100;
    const highestPrice = Math.max(...candleData.map((candle) => candle.high));
    const lowestPrice = Math.min(...candleData.map((candle) => candle.low));
    const averagePrice = candleData.reduce((sum, candle) => sum + candle.close, 0) / candleData.length;

    return {
        startingPrice,
        currentPrice,
        percentageChange,
        highestPrice,
        lowestPrice,
        averagePrice,
    }
}
"use client";

import SearchAccordion, { StockFormData } from "@/components/SearchAccordion";
import { StockChart } from "@/components/StockChart";
import { StockData } from "@/types/stockData";
import { useState } from "react";

export default function Main() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [stockData, setStockData] = useState<StockData | null>(null);

  const queryStock = async (formData: StockFormData) => {
    setErrorMessage(null);
    console.log(
      "Searching for stock:",
      formData.stockTicker,
      "with timeframe:",
      formData.timeFrame,
    );

    const params = new URLSearchParams({
      ticker: formData.stockTicker,
      timeframe: formData.timeFrame,
    });

    const response = await fetch(`/api/stocks?${params}`);

    const jsonData = await response.json();

    if (!response.ok) {
      setErrorMessage(jsonData.message);
    } else {
      setStockData({
        candles: jsonData.candles,
        tickerSymbol: formData.stockTicker,
        timeframe: formData.timeFrame,
      });
    }
  };

  return (
    <main className="flex min-h-screen flex-1 flex-col items-center bg-zinc-950 pt-8 font-sans">
      <h2 className="text-4xl font-bold text-white">Market Scope</h2>

      <SearchAccordion onSubmit={(data) => queryStock(data)} />

      {errorMessage && <div className="mt-4 text-red-500">{errorMessage}</div>}

      {stockData && stockData.candles.length > 0 && (
        <StockChart
          tickerSymbol={stockData.tickerSymbol}
          timeFrame={stockData.timeframe}
          candleData={stockData.candles}
        />
      )}
    </main>
  );
}

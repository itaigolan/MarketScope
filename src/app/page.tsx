"use client";

import SearchAccordion, { StockFormData } from "@/components/SearchAccordion";

export default function Main() {
  const queryStock = async (formData: StockFormData) => {
    console.log(
      "Searching for stock:",
      formData.stockTicker,
      "with interval:",
      formData.interval,
    );

    const params = new URLSearchParams({
      ticker: formData.stockTicker,
      interval: formData.interval,
    });

    const response = await fetch(`/api/stocks?${params}`);

    const jsonData = await response.json();

    console.log(jsonData)
  };

  return (
    <main className="flex flex-1 flex-col items-center bg-zinc-950 pt-8 font-sans">
      <h2 className="text-4xl font-bold text-white">Market Scope</h2>

      <SearchAccordion onSubmit={(data) => queryStock(data)} />
    </main>
  );
}

import { StockData } from "@/types/stockData";
import { formatPrice } from "@/util/formatPrice";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export const StockChart = ({ stockData }: { stockData: StockData }) => {
  const statistics = stockData.stockStatistics;

  const formatChange = (change: number) =>
  `${change > 0 ? "+" : ""}${change.toFixed(2)}%`;

  const changeColor =
    statistics.percentageChange > 0
      ? "text-emerald-400"
      : statistics.percentageChange < 0
        ? "text-rose-400"
        : "text-zinc-100";

  const statisticItems = [
    { label: "Current Price", value: formatPrice(statistics.currentPrice) },
    {
      label: "Percent Change",
      value: formatChange(statistics.percentageChange),
      valueClassName: changeColor,
    },
    { label: "Starting Price", value: formatPrice(statistics.startingPrice) },
    { label: "Highest Price", value: formatPrice(statistics.highestPrice) },
    { label: "Lowest Price", value: formatPrice(statistics.lowestPrice) },
    { label: "Average Price", value: formatPrice(statistics.averagePrice) },
  ];

  return (
    <div className="mt-8 w-full max-w-5xl px-4">
      <div className="text-lg font-semibold text-white">
        {stockData.tickerSymbol} - {stockData.timeframe}
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={stockData.candles}>
            <XAxis dataKey="datetime" stroke="#a1a1aa" />
            <YAxis domain={["auto", "auto"]} stroke="#a1a1aa" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="close"
              stroke="#2563eb"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <section className="mt-5" aria-labelledby="stock-statistics-heading">
        <h3
          id="stock-statistics-heading"
          className="mb-3 text-lg font-semibold text-white"
        >
          Statistics
        </h3>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {statisticItems.map(({ label, value, valueClassName }) => (
            <div
              key={label}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-4"
            >
              <dt className="text-sm text-zinc-400">{label}</dt>
              <dd
                className={`mt-1 text-lg font-semibold ${valueClassName ?? "text-zinc-100"}`}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
};

import { Candle } from "@/types/candle";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export const StockChart = ({
  tickerSymbol,
  timeFrame,
  candleData,
}: {
  tickerSymbol: string;
  timeFrame: string;
  candleData: Candle[];
}) => {
  return (
    <div className="mt-8 w-full max-w-5xl px-4">
      <div className="text-lg font-semibold text-white">
        {tickerSymbol} - {timeFrame}
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={candleData}>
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
    </div>
  );
};

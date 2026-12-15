import { TimeFrame } from "@/types/timeFrame";

export const formatDateTime = (date: Date): string => {
  // Twelve Data accepts YYYY-MM-DD HH:mm:ss.
  // We'll need to make our timezone handling explicit separately.
  return date.toISOString().slice(0, 19).replace("T", " ");
};

export const getStartDate = (endDate: Date, timeFrame: TimeFrame): Date => {
  const MONTHS_PER_TIME_FRAME: Record<TimeFrame, number> = {
    [TimeFrame.ONE_MONTH]: 1,
    [TimeFrame.THREE_MONTHS]: 3,
    [TimeFrame.SIX_MONTHS]: 6,
    [TimeFrame.ONE_YEAR]: 12,
  };

  const dayOfMonth = endDate.getUTCDate();

  // Create the target month's first day in UTC, then subtract the number of months based on the time frame.
  const startDate = new Date(
    Date.UTC(
      endDate.getUTCFullYear(),
      endDate.getUTCMonth() - MONTHS_PER_TIME_FRAME[timeFrame],
      1,
      endDate.getUTCHours(),
      endDate.getUTCMinutes(),
      endDate.getUTCSeconds(),
      endDate.getUTCMilliseconds(),
    ),
  );

  // Find the last day of the target month and set the date to the minimum of the original day of the month and the last day of the target month.
  startDate.setUTCMonth(startDate.getUTCMonth() + 1, 0);
  startDate.setUTCDate(Math.min(dayOfMonth, startDate.getUTCDate()));

  return startDate;
};

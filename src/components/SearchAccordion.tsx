"use client";

import * as Accordion from "@radix-ui/react-accordion";

const SearchAccordion = () => {
  return (
    <Accordion.Root
      type="single"
      collapsible
      className="mt-10 w-full max-w-2xl px-4"
    >
      <Accordion.Item
        value="search"
        className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900"
      >
        <Accordion.Header>
          <Accordion.Trigger className="group flex w-full items-center justify-between px-5 py-4 text-left text-lg font-semibold text-white hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400">
            Search Ticker Symbol
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="size-5 text-zinc-400 transition-transform group-data-[state=open]:rotate-180"
            >
              <path
                d="m5 7.5 5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content className="border-t border-zinc-800 px-5 py-5">
          <form className="flex flex-col gap-3">
            <label
              htmlFor="stock-ticker"
              className="text-sm font-medium text-zinc-300"
            >
              Stock Ticker
            </label>
            <input
              id="stock-ticker"
              name="stock-ticker"
              type="text"
              placeholder="Stock Ticker"
              className="min-w-0 flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-white placeholder:text-zinc-500 focus:border-zinc-700 focus:outline-none"
            />
            <label
              htmlFor="time-range"
              className="text-sm font-medium text-zinc-300"
            >
              Time range
            </label>
            <select
              id="time-range"
              name="range"
              defaultValue="1d"
              className="rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-white focus:border-zinc-700 focus:outline-none"
            >
              <option value="1d">1d</option>
              <option value="1w">1w</option>
              <option value="1m">1m</option>
              <option value="1year">1year</option>
            </select>
            <button
              className="rounded-lg bg-zinc-700 px-5 py-2.5 font-medium text-white transition-colors hover:bg-zinc-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
            >
              Search
            </button>
          </form>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
};

export default SearchAccordion;

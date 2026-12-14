import SearchAccordion from "@/components/SearchAccordion";

export default function Main() {
  return (
    <main className="flex flex-1 flex-col items-center bg-zinc-950 pt-8 font-sans">
      <h2 className="text-4xl font-bold text-white">Market Scope</h2>

      <SearchAccordion />
    </main>
  );
}

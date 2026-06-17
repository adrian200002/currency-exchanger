import { getCurrentRate } from "./api";
import ExchangeForm from "./ExchangeForm";

export default async function Home() {
  let initialRate: number | null = null;

  try {
    const data = await getCurrentRate();
    initialRate = data.rate;
  } catch {
    console.log("Failed to load exchange rate from server");
  }

  return (
    <div className="flex flex-col items-center justify-center flex-1">
      <div className="mb-4 text-center">
        <p className="text-sm text-gray-400">Current Rate</p>
        <p className="text-lg font-bold text-orange-400">
          1 EUR = {initialRate} PLN
        </p>
      </div>
      <ExchangeForm initialRate={initialRate} />
    </div>
  );
}

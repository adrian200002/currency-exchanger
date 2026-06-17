"use client";

import Image from "next/image";
import { Shuffle } from "lucide-react";
import { useState } from "react";
import { createTransaction, TransactionResponse } from "./api";
import { ClipLoader } from "react-spinners";
import TransacitonSuccess from "./TransacitonSuccess";

const MIN_AMOUNT = 10;
const MAX_AMOUNT = 100000000;

interface FormProps {
  initialRate: number | null;
}

const ExchangeForm = ({ initialRate }: FormProps) => {
  const [sendValue, setSendValue] = useState<string>("");
  const [getValue, setGetValue] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setLoading] = useState<boolean>(false);

  const [transactionResult, setTransactionResult] =
    useState<TransactionResponse | null>(null);

  const onGetValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedValue = e.target.value.replace(",", ".");

    if (formattedValue === "" || /^[0-9]*\.?[0-9]*$/.test(formattedValue)) {
      setSendValue(formattedValue);

      if (formattedValue === "" || formattedValue === ".") {
        setGetValue("");
        setError(null);
        return;
      }

      const numericValue = Number(formattedValue);

      if (numericValue < MIN_AMOUNT)
        setError(`Minimum amount is ${MIN_AMOUNT} EUR`);
      else if (numericValue > MAX_AMOUNT)
        setError(`Maximum amount is ${MAX_AMOUNT} EUR`);
      else {
        setError(null);

        if (initialRate) {
          const calculated = (numericValue * initialRate).toFixed(2);
          setGetValue(calculated);
        }
      }
    }
  };

  const onExchangeSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!initialRate) {
      setError("Exchange rate is unavailable. Please try again later.");
      return;
    }

    const numericValue = Number(sendValue);

    if (
      !sendValue ||
      isNaN(numericValue) ||
      numericValue < MIN_AMOUNT ||
      numericValue > MAX_AMOUNT
    ) {
      setError(
        `Please enter a valid amount between ${MIN_AMOUNT} and ${MAX_AMOUNT} EUR`,
      );
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await createTransaction(numericValue);
      if (data) setTransactionResult(data);
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const onGoBack = () => {
    setSendValue("");
    setGetValue("");
    setTransactionResult(null);
    setError(null);
  };

  if (transactionResult)
    return (
      <TransacitonSuccess result={transactionResult} onGoBack={onGoBack} />
    );

  return (
    <form
      className="flex flex-col items-center gap-4 bg-gray-800 p-8 rounded-md border border-gray-700"
      onSubmit={onExchangeSubmit}
    >
      <div className="flex items-center gap-5 bg-gray-600 rounded-md border border-gray-500 overflow-hidden">
        <div className="flex flex-col flex-1 pl-3 py-2">
          <span className="text-xs text-gray-300 font-semibold tracking-wide">
            You Send
          </span>
          <input
            type="text"
            className="text-xl text-white bg-transparent font-medium placeholder-gray-400 outline-none w-full"
            placeholder="0.00"
            inputMode="decimal"
            value={sendValue}
            onChange={onGetValueChange}
          />
        </div>
        <div className="flex items-center self-stretch gap-2 bg-gray-700 px-3 rounded-md">
          <div className="size-6 rounded-full overflow-hidden flex items-center justify-center">
            <Image
              src="https://flagcdn.com/eu.svg"
              alt="Europe flag"
              width={24}
              height={24}
              className="object-cover h-full w-full"
            />
          </div>
          <span className="text-white text-sm">EUR</span>
        </div>
      </div>

      {error && (
        <span className="text-red-400 text-xs font-medium self-start px-1 -mt-2">
          {error}
        </span>
      )}

      <Shuffle className="rotate-90 text-white" />

      <div className="flex items-center gap-5 bg-gray-600 rounded-md border border-gray-500 overflow-hidden">
        <div className="flex flex-col flex-1 pl-3 py-2">
          <span className="text-xs text-gray-300 font-semibold tracking-wide">
            You Get
          </span>
          <input
            type="text"
            className="text-xl text-white bg-transparent font-medium placeholder-gray-400 outline-none w-full"
            placeholder="0.00"
            value={getValue}
            disabled
          />
        </div>

        <div className="flex items-center self-stretch gap-2 bg-gray-700 px-3 rounded-md">
          <div className="size-6 rounded-full overflow-hidden flex items-center justify-center">
            <Image
              src="https://flagcdn.com/pl.svg"
              alt="Poland flag"
              width={24}
              height={24}
              className="object-cover h-full w-full"
            />
          </div>
          <span className="text-white text-sm">PLN</span>
        </div>
      </div>

      <button
        className="bg-orange-500 hover:bg-orange-600 active:scale-[0.99] text-white font-bold rounded-xl w-full py-3.5 mt-2 transition-all tracking-wide text-sm uppercase cursor-pointer"
        type="submit"
      >
        {isLoading ? <ClipLoader color="#FFFFFF" size={20} /> : "Exchange"}
      </button>
    </form>
  );
};

export default ExchangeForm;

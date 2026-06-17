import { TransactionResponse } from "./api";
import { ArrowRight, CheckCircle } from "lucide-react";

interface TransacitonSuccessProps {
  result: TransactionResponse;
  onGoBack: () => void;
}

const TransacitonSuccess = ({ result, onGoBack }: TransacitonSuccessProps) => {
  return (
    <div className="flex flex-col items-center gap-5 bg-gray-800 p-8 rounded-md max-w-md w-full border border-green-800 text-center">
      <CheckCircle className="size-14 text-green-400" />

      <div>
        <h3 className="text-xl font-bold text-white">Transaction Success</h3>
        <p className="text-gray-400 text-xs mt-1">ID: {result.id}</p>
      </div>

      <div className="flex items-center justify-center gap-3 bg-gray-700 px-6 py-4 rounded-xl w-full border border-gray-600">
        <span className="text-xl font-semibold text-white">
          {result.amount} EUR
        </span>
        <ArrowRight className="text-orange-500 size-5" />
        <span className="text-xl font-bold text-green-400">
          {result.plnEquivalent} PLN
        </span>
      </div>

      <div className="w-full text-left space-y-1.5 bg-gray-900 p-4 rounded-lg text-xs text-gray-300">
        <div className="flex justify-between">
          <span className="text-gray-400">Official Rate:</span>
          <span className="text-white">{result.exchangeRate}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Timestamp:</span>
          <span>{new Date(result.timestamp).toLocaleString()}</span>
        </div>
      </div>

      <button
        onClick={onGoBack}
        className="bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-xl w-full py-3 transition-colors text-sm uppercase cursor-pointer"
      >
        Exchange Again
      </button>
    </div>
  );
};

export default TransacitonSuccess;

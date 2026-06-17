export interface TransactionResponse {
  id: number;
  amount: number;
  plnEquivalent: number;
  exchangeRate: number;
  timestamp: string;
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function getCurrentRate(): Promise<{ rate: number }> {
  const response = await fetch(`${BASE_URL}/exchange/rate`);

  if (!response.ok)
    throw new Error("Failed to fetch current rate from backend");

  return response.json();
}

export async function createTransaction(
  amount: number,
): Promise<TransactionResponse> {
  const response = await fetch(`${BASE_URL}/exchange/transaction`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ amount }),
  });

  if (!response.ok) throw new Error("Transaction failed");

  return response.json();
}

export interface ApiResponse {
  exchange_rate: number;
}

export interface Transaction {
  id: number;
  amount: number;
  plnEquivalent: number;
  exchangeRate: number;
  timestamp: Date;
}

import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ApiResponse, Transaction } from './types/exchange.types';

@Injectable()
export class ExchangeService {
  private exchangeRate: number | null = null;
  private cacheExpirationDate: number | null = null;
  private transactions: Transaction[] = [];

  async getRate(): Promise<number> {
    if (
      this.exchangeRate &&
      this.cacheExpirationDate &&
      this.cacheExpirationDate > Date.now()
    ) {
      console.log('Getting rate from cache');
      return this.exchangeRate;
    } else {
      console.log('Fetching rate from API');

      try {
        const response = await fetch(`${process.env.API_URL}`, {
          headers: {
            'x-api-key': `${process.env.API_KEY}`,
          },
        });

        if (!response.ok) throw new Error('Api response Error');

        const data = (await response.json()) as ApiResponse;
        const rate = data.exchange_rate;

        if (
          rate === undefined ||
          rate === null ||
          typeof rate !== 'number' ||
          isNaN(rate)
        )
          throw new Error('Invalid rate data');

        this.exchangeRate = rate;
        this.cacheExpirationDate = Date.now() + 60000;

        return this.exchangeRate;
      } catch {
        throw new HttpException(
          'Failed to fetch exchange rate',
          HttpStatus.FAILED_DEPENDENCY,
        );
      }
    }
  }

  async createTransaction(amount: number): Promise<Transaction> {
    const currentRate = await this.getRate();
    const plnEquivalent = Number((amount * currentRate).toFixed(2));

    const newTransaction: Transaction = {
      id: this.transactions.length + 1,
      amount: amount,
      plnEquivalent,
      exchangeRate: currentRate,
      timestamp: new Date(),
    };

    this.transactions.push(newTransaction);

    console.log(this.transactions, 'ADDED TRANSACTION');
    return newTransaction;
  }
}

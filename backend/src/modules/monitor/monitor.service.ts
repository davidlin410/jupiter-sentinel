import { Injectable, Logger } from '@nestjs/common';
import { JupiterService } from '../jupiter/jupiter.service';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class MonitorService {
  private readonly logger = new Logger(MonitorService.name);
  private priceHistory = new Map<string, number[]>(); // mint -> last 10 prices

  constructor(private jupiterService: JupiterService) {}

  @Cron(CronExpression.EVERY_30_SECONDS)
  async monitorVolatility() {
    this.logger.debug('Running volatility monitor...');
    // Example: Monitor popular tokens
    const tokensToWatch = [
      'So11111111111111111111111111111111111111112', // SOL
      'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', // USDC
    ];

    try {
      const prices = await this.jupiterService.getPrices(tokensToWatch);
      
      for (const [mint, priceData] of Object.entries(prices)) {
        const price = priceData.price;
        if (!this.priceHistory.has(mint)) this.priceHistory.set(mint, []);
        
        const history = this.priceHistory.get(mint)!;
        history.push(price);
        if (history.length > 20) history.shift();

        const volatility = this.calculateVolatility(history);
        if (volatility > 0.05) { // 5% threshold
          this.logger.warn(`High volatility detected for ${mint}: ${volatility.toFixed(4)}`);
          // Trigger strategy logic here
        }
      }
    } catch (error) {
      this.logger.error('Monitor failed', error);
    }
  }

  private calculateVolatility(prices: number[]): number {
    if (prices.length < 2) return 0;
    const returns = prices.slice(1).map((p, i) => (p - prices[i]) / prices[i]);
    const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
    const variance = returns.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / returns.length;
    return Math.sqrt(variance);
  }
}
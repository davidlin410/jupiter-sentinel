import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';
import { ReferralProvider } from "@jup-ag/referral-sdk";
import { Connection, Keypair, PublicKey, sendAndConfirmTransaction  } from '@solana/web3.js';
import { RecurringDCADto } from './dto/recurring-dca.dto';
import { OrderDCADto } from './dto/order-dca.dto';
import { CreateTriggerOrderDto } from './dto/create-trigger-order.dto';
import { SwapDto } from './dto/swap.dto';

@Injectable()
export class JupiterService {
  private readonly logger = new Logger(JupiterService.name);
  private readonly api: AxiosInstance;
  private readonly connection: Connection;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('JUPITER_API_KEY');
    if (!apiKey) {
      throw new Error('JUPITER_API_KEY environment variable is required');
    }

    this.api = axios.create({
      baseURL: 'https://api.jup.ag',
      headers: {
        'x-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      timeout: 20000,
    });

    this.connection = new Connection(
      this.configService.get<string>('SOLANA_RPC_URL')!,
      'confirmed'
    );
  
    const provider = new ReferralProvider(this.connection);
  }

  // Price API v3
  async getPrices(mints: string[]): Promise<Record<string, { price: number; timestamp?: number }>> {
    if (mints.length > 50) throw new BadRequestException('Max 50 mints allowed');
    try {
      const { data } = await this.api.get(`/price/v3?ids=${mints.join(',')}`);
      return data;
    } catch (error: any) {
      this.logger.error('Price API failed', error.response?.data || error.message);
      throw new BadRequestException('Failed to fetch prices');
    }
  }

  // Tokens Search
  async searchTokens(query: string) {
    const { data } = await this.api.get(`/tokens/v2/search?q=${encodeURIComponent(query)}`);
    return data;
  }

  // Swap V2 - Recommended (Managed)
  async getSwapOrder(params: any) {
    const { data } = await this.api.get('/swap/v2/order', params); // or /order depending on exact
    return data;
  }

  async executeSwap(swapDto: SwapDto) {
    const { data } = await this.api.post('swap/v2/execute', swapDto);
    return data;
  }

  // Trigger Orders V2 (USD based)
  async createTriggerOrder(params: CreateTriggerOrderDto) {
    const { data } = await this.api.post('/trigger/v2/orders/price', params);
    return data;
  }


  // Recurring / DCA
  async createDCA(params: RecurringDCADto) {
    const { data } = await this.api.post('/recurring/v1/execute', params);
    return data;
  }

  async getDCAOrders(dto: OrderDCADto) {
    const params: any = dto;
    const { data } = await this.api.get('/recurring/v1/getRecurringOrders', params);
    return data;
  }
}
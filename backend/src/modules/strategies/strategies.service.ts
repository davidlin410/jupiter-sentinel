import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { JupiterService } from '../jupiter/jupiter.service';
import { WalletService } from '../wallet/wallet.service';
import { CreateStrategyDto } from './dto/create-strategy.dto';
import { RecurringDCADto } from '../jupiter/dto/recurring-dca.dto';

@Injectable()
export class StrategiesService {
  private readonly logger = new Logger(StrategiesService.name);

  constructor(
    private jupiterService: JupiterService,
    private walletService: WalletService,
  ) {}

  async createStrategy(dto: CreateStrategyDto) {
    const isValidWallet = await this.walletService.verifyWalletOwnership(dto.wallet);
    if (!isValidWallet) throw new BadRequestException('Invalid wallet');

    if (dto.type === 'volatility_trigger') {
      return this.createVolatilityTrigger(dto);
    } else if (dto.type === 'adaptive_dca') {
      return this.createAdaptiveDCA({
        requestId: dto.requestId,
        signedTransaction: dto.signedTransaction
      });
    }

    throw new BadRequestException('Unsupported strategy type');
  }

  private async createVolatilityTrigger(dto: CreateStrategyDto) {
    // Example: Create OCO trigger when volatility is high
    const triggerParams = {
      orderType: 'single',
      depositRequestId: dto.requestId,
      depositSignedTx: dto.signedTransaction,
      userPubkey: dto.wallet,
      inputMint: dto.tokens[0], // Example: 'So11111111111111111111111111111111111111112',
      inputAmount: dto.amount.toString(),
      outputMint: dto.tokens[1] || 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
      triggerMint: 'So11111111111111111111111111111111111111112',
      triggerCondition: 'above',  // 'above' or 'below'
      triggerPriceUsd: 0,
      slippageBps: 100,  // 1%
      expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
    };

    return this.jupiterService.createTriggerOrder(triggerParams);
  }

  private async createAdaptiveDCA(dto: RecurringDCADto) {
    
    return this.jupiterService.createDCA(dto);
  }
}
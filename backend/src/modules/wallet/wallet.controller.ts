import { Controller, Get, Param, BadRequestException } from '@nestjs/common';
import { WalletService } from './wallet.service';

@Controller('wallet')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Get('verify/:publicKey')
  async verify(@Param('publicKey') publicKey: string) {
    const isValid = await this.walletService.verifyWalletOwnership(publicKey);
    if (!isValid) throw new BadRequestException('Invalid wallet address');
    return { valid: true, publicKey };
  }
}
import { Module } from '@nestjs/common';
import { StrategiesService } from './strategies.service';
import { JupiterModule } from '../jupiter/jupiter.module';
import { WalletModule } from '../wallet/wallet.module';
import { StrategiesController } from './strategies.controller';
import { JupiterService } from '../jupiter/jupiter.service';

@Module({
  imports: [JupiterModule, WalletModule],
  providers: [StrategiesService, JupiterService],
  controllers: [StrategiesController], // added controller
  exports: [StrategiesService],
})
export class StrategiesModule {}
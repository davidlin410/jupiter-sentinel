import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { WalletModule } from './modules/wallet/wallet.module';
import { JupiterModule } from './modules/jupiter/jupiter.module';
import { StrategiesModule } from './modules/strategies/strategies.module';
import { MonitorModule } from './modules/monitor/monitor.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // makes ConfigService available everywhere
      envFilePath: '.env', // default is `.env` in root
    }),
    WalletModule,
    JupiterModule,
    StrategiesModule,
    MonitorModule
  ],
  controllers: [AppController],
  providers: [AppService],
})

export class AppModule implements OnModuleInit {
  constructor() {}

  async onModuleInit() {
    try {
      console.log('✅ App module started successful!');
    } catch (error) {
      console.error('❌ App module started failed!', error);
    }
  }
}

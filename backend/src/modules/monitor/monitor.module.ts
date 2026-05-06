import { Module } from '@nestjs/common';
import { MonitorService } from './monitor.service';
import { JupiterModule } from '../jupiter/jupiter.module';

@Module({
  imports: [JupiterModule],
  providers: [MonitorService],
  exports: [MonitorService],
})
export class MonitorModule {}
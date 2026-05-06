import { Controller, Get } from '@nestjs/common';
import { MonitorService } from './monitor.service';

@Controller('monitor')
export class MonitorController {
  constructor(private readonly monitorService: MonitorService) {}

  @Get('status')
  getStatus() {
    return { status: 'running', message: 'Volatility monitor active' };
  }
}
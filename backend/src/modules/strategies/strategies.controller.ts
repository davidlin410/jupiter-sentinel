import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { StrategiesService } from './strategies.service';
import { CreateStrategyDto } from './dto/create-strategy.dto';
import { JupiterService } from '../jupiter/jupiter.service';
import { SwapDto } from '../jupiter/dto/swap.dto';
import { CreateTriggerOrderDto } from '../jupiter/dto/create-trigger-order.dto';

@Controller('strategies')
export class StrategiesController {
  constructor(
    private readonly strategiesService: StrategiesService,
    private readonly jupiterService: JupiterService
  ) {}

  @Post()
  async create(@Body() dto: CreateStrategyDto) {
    return this.strategiesService.createStrategy(dto);
  }

  @Get('wallet/:wallet')
  async getStrategies(@Param('wallet') wallet: string) {
    // Implement fetching logic if needed
    return { wallet, message: 'Strategies endpoint ready' };
  }

  @Post('swap')
  async swap(@Body() dto: SwapDto) {
    return this.jupiterService.executeSwap(dto);
  }

  @Post('trigger')
  async createTrigger(@Body() dto: CreateTriggerOrderDto) {
    return this.jupiterService.createTriggerOrder(dto);
  }
}
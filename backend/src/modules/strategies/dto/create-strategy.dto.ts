import { IsString, IsNumber, IsArray, IsOptional, IsEnum } from 'class-validator';

export enum StrategyType {
  VOLATILITY_TRIGGER = 'volatility_trigger',
  ADAPTIVE_DCA = 'adaptive_dca',
}

export class CreateStrategyDto {
  @IsString()
  wallet!: string;

  @IsArray()
  tokens!: string[];

  @IsEnum(StrategyType)
  type!: StrategyType;

  @IsNumber()
  riskLevel!: number; // 1-10

  @IsNumber()
  amount!: number;

  @IsOptional()
  @IsNumber()
  targetVolatility?: number;

  @IsString()
  requestId!: string; // Example: "a1b2c3d4-e5f6-7890-abcd-ef1234567890"

  @IsString()
  signedTransaction!: string;
}
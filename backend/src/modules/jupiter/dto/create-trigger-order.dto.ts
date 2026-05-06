import { IsString, IsNumber, IsBoolean } from 'class-validator';


export class CreateTriggerOrderDto {
  @IsString()
  orderType!: string; 

  @IsString()
  depositRequestId!: string; 

  @IsString()
  depositSignedTx!: string;

  @IsString()
  userPubkey!: string;

  @IsString()
  inputMint!: string;
  
  @IsString()
  inputAmount!: string;

  @IsString()
  outputMint!: string;

  @IsString()
  triggerMint!: string;

  @IsString()
  triggerCondition!: string;

  @IsNumber()
  triggerPriceUsd!: number;

  @IsNumber()
  slippageBps!: number;

}

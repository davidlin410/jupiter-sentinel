import { IsString } from 'class-validator';


export class SwapDto {
  @IsString()
  signedTransaction!: string; 

  @IsString()
  requestId!: string; 

  @IsString()
  lastValidBlockHeight!: string;
   
}
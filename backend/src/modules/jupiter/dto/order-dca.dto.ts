import { IsString, IsNumber, IsBoolean } from 'class-validator';


export class OrderDCADto {
  @IsString()
  recurringType!: string; // DEPRECATED: The 'price' value is deprecated.

  @IsString()
  orderStatus!: string; // Available options: active, history 

  @IsString()
  user!: string;

  @IsNumber()
  page!: number | null;

  @IsString()
  mint!: string | null;
  
  @IsBoolean()
  includeFailedTx!: boolean;
   
}

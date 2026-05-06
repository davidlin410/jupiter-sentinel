import { IsString } from 'class-validator';


export class RecurringDCADto {
  @IsString()
  requestId!: string; // Example: "a1b2c3d4-e5f6-7890-abcd-ef1234567890"

  @IsString()
  signedTransaction!: string; // Example: "AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAEN..."
}

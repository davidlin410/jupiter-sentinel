import { IsOptional } from 'class-validator';

export class AuditorCompanyDto {
  @IsOptional()
  auditor_id?: string;

  @IsOptional()
  company_id?: number;
}

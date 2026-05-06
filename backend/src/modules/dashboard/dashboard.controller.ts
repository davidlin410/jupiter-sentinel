import { Controller, Get, Query, Req, BadRequestException, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('data')
  async getDashboardData(
    @Query('company_id') companyId: number,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
    @Req() req: any,
  ) {
    if (!companyId || !startDate || !endDate) {
      throw new BadRequestException('company_id, startDate, endDate are required');
    }
    return this.dashboardService.getDashboardData(companyId, startDate, endDate, req.user);
  }

}

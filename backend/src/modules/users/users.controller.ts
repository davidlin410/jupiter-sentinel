import { Controller, Get, Post, Body, Query, Param, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { User } from 'src/entities/user.entity';
import { ProfileUserDto } from './dto/profile-user.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { AuditorCompanyDto } from './dto/auditor-company.dto';

@Controller('user')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('change_roles')
  changeRoles() {
    return this.usersService.changeRoles();
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  current(@Req() req: any) {
    return this.usersService.current(req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('search')
  search(@Query('role') role: string) {
    return this.usersService.search(role);
  }

  @UseGuards(JwtAuthGuard)
  @Post('create')
  create(@Body() dto: CreateUserDto, @CurrentUser() user: User) {
    return this.usersService.create(dto, user);
  }

  @UseGuards(JwtAuthGuard)
  @Post('update')
  update(@Body('id') userId: string, @Body() dto: UpdateUserDto, @CurrentUser() user: User) {
    return this.usersService.update(userId, dto, user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('delete/:id')
  delete(@Param('id') id: number, @CurrentUser() user: User) {
    return this.usersService.delete(id, user);
  }

  @UseGuards(JwtAuthGuard)
  @Post('assign_company')
  assignCompany(@Body('user_id') userId: string, @Body('company_id') companyId: number, @CurrentUser() user: User) {
    return this.usersService.assignCompany(userId, companyId, user);
  }

  @UseGuards(JwtAuthGuard)
  @Post('profile')
  profile(@CurrentUser() user: User) {
    return this.usersService.getProfile(user);
  }

  @UseGuards(JwtAuthGuard)
  @Post('update_profile')
  update_profile(@Body() dto: ProfileUserDto, @CurrentUser() user: User) {
    return this.usersService.update_profile(dto, user);
  }

  @UseGuards(JwtAuthGuard)
  @Post('change_password')
  change_password(@Body() dto: ChangePasswordDto, @CurrentUser() user: User) {
    return this.usersService.change_password(dto, user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('auditors')
  auditors(@CurrentUser() user: User) {
    return this.usersService.get_auditors(user);
  }

  @UseGuards(JwtAuthGuard)
  @Post('auditor_company')
  auditor_company(@Body() dto: AuditorCompanyDto, @CurrentUser() user: User) {
    return this.usersService.auditor_company(dto, user);
  }
}

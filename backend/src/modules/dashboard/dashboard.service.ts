import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as dayjs from 'dayjs';

@Injectable()
export class DashboardService {
  constructor(
   
  ) {}

  async getDashboardData(companyId: number, startDate: string, endDate: string, user: any) {
    const chartStart = dayjs.default(startDate);
    const chartEnd = dayjs.default(endDate);

    const keyArray: string[] = [];
    const totalExpenseArray: number[] = [];
    const totalIncomingArray: number[] = [];
    const dateArray: string[] = [];

    let dt = chartStart.clone();
    while (dt.isBefore(chartEnd)) {
      const date = dt.format('YYYY-MM-DD');
      dateArray.push(date);
      keyArray.push(dt.format('MMM/DD'));
      dt = dt.add(1, 'day');
    }

    const data: any = {
      key_array: keyArray,
      total_expense_array: totalExpenseArray,
      total_incoming_array: totalIncomingArray,
    };

    // User chart
    const userArray: string[] = [];
    const usersExpense: number[] = [];
    const usersIncoming: number[] = [];

    data.user_array = userArray;
    data.users_expense = usersExpense;
    data.users_incoming = usersIncoming;

    // Accounts chart
    const accountArray: string[] = [];
    const accountsExpense: number[] = [];
    const accountsIncoming: number[] = [];
    const accountsBalance: number[] = [];

    data.account_array = accountArray;
    data.accounts_expense = accountsExpense;
    data.accounts_incoming = accountsIncoming;
    data.accounts_balance = accountsBalance;

    return data;
  }
}

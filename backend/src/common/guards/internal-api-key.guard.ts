// src/auth/guards/internal-api-key.guard.ts
import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Request } from 'express';
import { Store } from '../../entities/store.entity';
import { InternalStoreRequest } from '../../common/types/internal-store-request.type';

@Injectable()
export class InternalApiKeyGuard implements CanActivate {
  constructor(
    private readonly configService: ConfigService,
    @InjectRepository(Store)
    private readonly storeRepository: Repository<Store>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<InternalStoreRequest>();

    this.validateInternalApiKey(request);

    const storeName = this.extractStoreName(request);
    const clientIp = this.extractClientIp(request);

    if (!storeName) {
      throw new UnauthorizedException('storeName is required');
    }

    if (!clientIp) {
      throw new UnauthorizedException('Unable to resolve client IP address');
    }

    const store = await this.storeRepository
      .createQueryBuilder('store')
      .select(['store.id', 'store.name', 'store.agent_ip_address'])
      .where('LOWER(store.name) = LOWER(:storeName)', { storeName })
      .andWhere('store.agent_ip_address = :clientIp', { clientIp })
      .getOne();

    if (!store) {
      throw new ForbiddenException(
        'Store is not authorized for this IP address',
      );
    }

    request.internalStore = {
      id: store.id,
      name: store.name,
      agent_ip_address: store.agent_ip_address,
    };

    return true;
  }

  private validateInternalApiKey(request: Request): void {
    const provided = request.header('x-internal-api-key');
    const expected = this.configService.get<string>('INTERNAL_PYTHON_API_KEY');

    if (!expected) {
      throw new InternalServerErrorException(
        'INTERNAL_PYTHON_API_KEY is missing',
      );
    }

    if (!provided || provided !== expected) {
      throw new UnauthorizedException('Invalid internal API key');
    }
  }

  private extractStoreName(request: Request): string | undefined {
    const fromQuery =
      typeof request.query.storeName === 'string'
        ? request.query.storeName.trim()
        : undefined;

    const fromHeader = request.header('x-store-name')?.trim();

    return fromQuery || fromHeader || undefined;
  }

  private extractClientIp(request: Request): string | undefined {
    const xForwardedFor = request.headers['x-forwarded-for'];
    const xRealIp = request.headers['x-real-ip'];

    let ip: string | undefined;

    if (typeof xForwardedFor === 'string' && xForwardedFor.length > 0) {
      ip = xForwardedFor.split(',')[0]?.trim();
    } else if (Array.isArray(xForwardedFor) && xForwardedFor.length > 0) {
      ip = xForwardedFor[0]?.split(',')[0]?.trim();
    } else if (typeof xRealIp === 'string' && xRealIp.length > 0) {
      ip = xRealIp.trim();
    } else if (request.ip) {
      ip = request.ip;
    } else if (request.socket?.remoteAddress) {
      ip = request.socket.remoteAddress;
    }

    return this.normalizeIp(ip);
  }

  private normalizeIp(ip?: string): string | undefined {
    if (!ip) return undefined;

    if (ip.startsWith('::ffff:')) {
      return ip.replace('::ffff:', '');
    }

    if (ip === '::1') {
      return '127.0.0.1';
    }

    return ip;
  }
}
import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { join } from 'path';

import { User } from './entities/user.entity';
import { Company } from './entities/company.entity';
import { Store } from './entities/store.entity';
import { CompanyIp } from './entities/company-ip.entity';
import { Camera } from './entities/camera.entity';
import { Customer } from './entities/customer.entity';
import { CustomerStoreVisit } from './entities/customer-store-visit.entity';
import { CustomerEmbedding } from './entities/customer-embedding.entity';
import { CustomerStoreBuy } from './entities/customer-store-buy.entity';
 
export const getTypeOrmConfig = async (
  configService: ConfigService,
): Promise<TypeOrmModuleOptions> => {
  const isProd = process.env.NODE_ENV === 'production';

  return {
    type: 'postgres',
    host: configService.get<string>('DB_HOST'),
    port: configService.get<number>('DB_PORT'),
    username: configService.get<string>('DB_USER'),
    password: configService.get<string>('DB_PASSWORD'),
    database: configService.get<string>('DB_DATABASE'),
    // ✅ Use absolute glob from project root
    entities: [User, Company, Store, CompanyIp, Camera, Customer, CustomerStoreVisit, CustomerEmbedding, CustomerStoreBuy],
    // entities: [
    //   process.env.NODE_ENV === 'production'
    //     ? join(process.cwd(), 'dist/**/*.entity.js')
    //     : join(process.cwd(), 'src/**/*.entity.ts'),
    // ],
    //entities: [__dirname + '/**/*.entity{.ts,.js}'],
    //entities: [isProd ? 'dist/**/*.entity.js' : 'src/**/*.entity.ts'],
    //migrations: [isProd ? 'dist/migrations/*.js' : 'src/migrations/*.ts'],
    autoLoadEntities: false,
    synchronize: false, // ❌ disable in prod
    logging: true,
    extra: {
      connectionLimit: 10, // pool size
      keepAliveInitialDelay: 10000,
      enableKeepAlive: true,
    },
  };
};

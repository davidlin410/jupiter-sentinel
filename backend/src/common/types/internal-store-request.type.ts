// src/common/types/internal-store-request.type.ts
import { Request } from 'express';
import { Store } from '../../entities/store.entity';

export type InternalStoreRequest = Request & {
  internalStore?: Pick<Store, 'id' | 'name' | 'agent_ip_address'>;
};
import { Injectable, Logger } from '@nestjs/common';
import { Connection, PublicKey } from '@solana/web3.js';

@Injectable()
export class WalletService {
  private readonly logger = new Logger(WalletService.name);
  private readonly connection: Connection;

  constructor() {
    this.connection = new Connection('https://api.mainnet-beta.solana.com', 'confirmed');
  }

  async verifyWalletOwnership(publicKey: string): Promise<boolean> {
    try {
      new PublicKey(publicKey); // Validate format
      // You can add balance check or nonce verification here in production
      return true;
    } catch (error) {
      this.logger.warn(`Invalid public key: ${publicKey}`);
      return false;
    }
  }

  getConnection(): Connection {
    return this.connection;
  }
}
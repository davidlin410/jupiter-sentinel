import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
  BeforeInsert,
  BeforeUpdate,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';
import * as bcrypt from 'bcrypt';
import { backup } from 'node:sqlite';
//import { Timestamp } from 'typeorm/browser';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true, length: 191 })
  username!: string;

  @Column({ nullable: true, length: 191 })
  email?: string;

  @Column({ nullable: true })
  phone_number?: string;

  @Column({ nullable: true, length: 191 })
  role!: string;

  // @Column({ nullable: true })
  // company_id?: number | null;

  @Column({ nullable: true })
  email_verified_at?: number;

  @Column({ select: false, length: 100 })
  password?: string;

  @Column({ nullable: true, length: 191 })
  firstname?: string;

  @Column({ nullable: true, length: 191 })
  lastname?: string;

  @Column({ default: false })
  enable_google2fa: boolean = false;

  @Column({ nullable: true, length: 191 })
  google2fa_secret: string = '';

  @Column({ nullable: true, length: 191 })
  last_ip?: string;

  @Column({ nullable: true, length: 191 })
  ip_address?: string;

  @Column({ nullable: true, length: 191 })
  picture?: string;

  @Column({ nullable: true, length: 100 })
  remember_token?: string;
  
  // @JoinColumn({ name: 'company_id' })
  // @ManyToOne(() => Company, (company) => company.users)
  // company?: Company;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at!: Date;

  // Computed property equivalent to Laravel's accessor
  get photoUrl(): string {
    const hash = require('crypto').createHash('md5').update(this.username.toLowerCase()).digest('hex');
    const defaultUrl = this.username ? encodeURIComponent(`https://ui-avatars.com/api/${this.username}`) : 'mp';
    return `https://www.gravatar.com/avatar/${hash}.jpg?s=200&d=${defaultUrl}`;
  }

  // Helper method to check role
  hasRole(role: string): boolean {
    return this.role === role;
  }

  // Hash password automatically before insert or update
  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password) {
      const salt = await bcrypt.genSalt();
      this.password = await bcrypt.hash(this.password, salt);
    }
  }

  // Static helper to change roles (like Laravel)
  static async changeRoles(userRepo: any) {
    await userRepo.update({ role: 'admin' }, { role: 'super_admin' });
    await userRepo.update({ role: 'user' }, { role: 'admin' });
  }
}

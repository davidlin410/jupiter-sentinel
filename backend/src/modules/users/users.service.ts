import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from 'src/entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { CurrentUser } from '../auth/current-user.decorator';
import { ProfileUserDto } from './dto/profile-user.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { AuditorCompanyDto } from './dto/auditor-company.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
  ) {}

  async findById(id: string): Promise<User> {
    const user = await this.usersRepo.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepo.findOne({ where: { email } });
  }

  /*async findByUsername(username: string): Promise<User | null> {
    return this.usersRepo
    .createQueryBuilder("user")
    .addSelect("user.password") // 👈 force include password
    .where("user.username = :username", { username })
    .getOne();
  }*/
  async findByUsername(username: string): Promise<User | null> {
    console.log('🟡 [findByUsername] Called with:', username);

    try {
      // 🔹 Run a quick raw query test first
      const test = await this.usersRepo.query('SELECT 1');
      console.log('✅ DB Connection OK:', test);

      // Recommended: use QueryBuilder
      const user = await this.usersRepo
        .createQueryBuilder('user')
        .addSelect('user.password')
        .where('user.username = :username', { username })
        .getOne();

      console.log('🧩 Query result:', user);
      return user ?? null;
    } catch (err) {
      console.error('❌ [findByUsername] Error:', err);
      throw err;
    }
  }

  async current(userId: string) {
    return this.usersRepo.findOne({
      where: { id: userId },
      // relations: ['company'],
    });
  }

  async getProfile(currentUser?: User) {
    if(!currentUser) {
      throw new NotFoundException('User not found');
    }

    if(!currentUser.remember_token || currentUser.remember_token === '') {
      throw new ForbiddenException('User alredy logout');
    }

    let companyInfo: any = {
      id: 0,
      name: ""
    }

    return {
      id: currentUser.id,
      name: currentUser.username,
      first_name: currentUser.firstname,
      last_name: currentUser.lastname,
      email: currentUser.email,
      role: currentUser.role,
      avatarUrl: currentUser.photoUrl,
      enable_google2fa: currentUser.enable_google2fa,
      google2fa_secret: currentUser.google2fa_secret,
      company: companyInfo
    }
  }

  async search(role?: string): Promise<UserResponseDto[]> {
    const query = this.usersRepo
      .createQueryBuilder('user')
      //.leftJoinAndSelect('user.company', 'company');

    if (role) {
      query.andWhere('user.role = :role', { role });
    }

    const users = await query.getMany();

    return users.map((u) => ({
      id: u.id,
      name: u.username,
      avatar: u.picture || u.photoUrl, // fallback to computed gravatar
      //company: u.company ? u.company.name : '',
      email: u.email || '',
      phone: u.phone_number || '',
      role: u.role,
      status: u.enable_google2fa, // or some other field meaning "active/inactive"
      ip_address: u.ip_address || '',
    }));
  }

  async create(dto: CreateUserDto, currentUser?: User) {
    if(!currentUser) {
      throw new NotFoundException('User not found');
    }

    if(!currentUser.hasRole('super_admin')) {
      throw new ForbiddenException('Only Super Admin can create users');
    }

    // 👇 Check if username exists
    const existingUsername = await this.usersRepo.findOne({ where: { username: dto.username } });
    if (existingUsername) {
      throw new ForbiddenException('Username already taken');
    }

    // 👇 Check if email exists
    const existingEmail = await this.usersRepo.findOne({ where: { email: dto.email } });
    if (existingEmail) {
      throw new ForbiddenException('Email already registered');
    }

  
    const user = this.usersRepo.create({ ...dto, password: dto.password, email_verified_at:  1});
    // if (dto.company_id) {
    //   user.company_id = dto.company_id;
    //   user.company = { id: dto.company_id } as any;
    // }
    const savedUser = await this.usersRepo.save(user);

    // Reload with relations
    const userData = await this.usersRepo.findOne({
      where: { id: savedUser.id },
      //relations: ["company"], // 👈 load company relation
    });

    //console.log('companyData: ', userData);

    if(!userData) {
      throw new NotFoundException('User adding failed');
    }
    return {
      id: userData.id,
      name: userData.username,
      avatar: userData.picture || userData.photoUrl, // fallback to computed gravatar
      //company: userData.company ? userData.company.name : '',
      email: userData.email || '',
      phone: userData.phone_number || '',
      role: userData.role,
      status: userData.enable_google2fa, // or some other field meaning "active/inactive"
      ip_address: userData.ip_address || '',
    };
  }

  async change_password(dto: ChangePasswordDto, currentUser?: User) {
    if(!currentUser) {
      throw new NotFoundException('User not found');
    }

    currentUser.password = dto.password;
    await this.usersRepo.save(currentUser);
    return {
      ok: true
    }
  }

  async auditor_company(dto: AuditorCompanyDto, currentUser?: User) {
    if(!currentUser) {
      throw new NotFoundException('User not found');
    }

    // Only super admins can fetch all auditors, adjust if needed
    if (!currentUser.hasRole('super_admin')) {
      throw new ForbiddenException('Only Super Admin can view auditors');
    }


    if (!dto.auditor_id) {
      throw new BadRequestException('auditor_id is required');
    }

    const auditor = await this.usersRepo.findOne({ where: { id: dto.auditor_id } });

    if (!auditor) {
      throw new NotFoundException('Auditor not found');
    }

    // Update company_id: set to null if 0
    console.log('dto.company_id: ', dto.company_id);
    //auditor.company_id = dto.company_id && dto.company_id !== 0 ? dto.company_id : null;

    // Optionally update company relation
    //auditor.company = auditor.company_id ? { id: auditor.company_id } as any : null;

    await this.usersRepo.save(auditor);

    return {
      status: true,
      auditor: {
        id: auditor.id,
        username: auditor.username,
        // company_id: auditor.company_id,
        //company_name: auditor.company?.name ?? null,
      },
    };
    
  }

  async get_auditors(currentUser?: User) {
    if(!currentUser) {
      throw new NotFoundException('User not found');
    }

    // Only super admins can fetch all auditors, adjust if needed
    if (!currentUser.hasRole('super_admin')) {
      throw new ForbiddenException('Only Super Admin can view auditors');
    }

    const auditors = await this.usersRepo
    .createQueryBuilder('user')
    .leftJoinAndSelect('user.company', 'company')
    .where('user.role = :role', { role: 'auditor' })
    .getMany();

    return auditors.map((u, index) => ({
      id: index + 1, // row number starting from 1
      audit_user: {
        id: u.id,
        name: u.username,
      },
      company: {
        //id: u.company?.id ?? 0,
        //name: u.company?.name ?? 'No company',
      },
    }));
  }
    

  async update_profile(dto: ProfileUserDto, currentUser?: User) {
    if(!currentUser) {
      throw new NotFoundException('User not found');
    }

    // 👇 Check unique username (excluding this user)
    if (dto.username) {
      const existingUsername = await this.usersRepo.findOne({ where: { username: dto.username } });
      if (existingUsername && existingUsername.id !== currentUser.id) {
        throw new ForbiddenException('Username already taken');
      }
    }

    // 👇 Check unique email (excluding this user)
    if (dto.email) {
      const existingEmail = await this.usersRepo.findOne({ where: { email: dto.email } });
      if (existingEmail && existingEmail.id !== currentUser.id) {
        throw new ForbiddenException('Email already registered');
      }
    }

    currentUser.username = dto.username ?? currentUser.username;
    currentUser.email = dto.email ?? currentUser.email;
    currentUser.firstname = dto.first_name ?? currentUser.firstname;
    currentUser.lastname = dto.last_name ?? currentUser.lastname;
    currentUser.phone_number = dto.phone_number ?? currentUser.phone_number;

    await this.usersRepo.save(currentUser);

    const profileUser: any = await this.usersRepo.findOne({
      where: { id: currentUser.id },
      //relations: ['company'],
    });

    return {
      id: currentUser.id,
      name: profileUser.username,
      first_name: profileUser.first_name,
      last_name: profileUser.last_name,
      email: profileUser.email,
      role: profileUser.role,
      avatarUrl: profileUser.photoUrl,
      enable_google2fa: profileUser.enable_google2fa,
      google2fa_secret: profileUser.google2fa_secret,
      phone_number: profileUser.phone_number,
    }
  }

  async update(id: string, dto: UpdateUserDto, currentUser?: User) {
    if(!currentUser) {
      throw new NotFoundException('User not found');
    }

    if(currentUser.id != id) {
      if(!currentUser.hasRole('super_admin')) {
        throw new ForbiddenException('Only Super Admin can update users');
      }
    }

    // 👇 Check unique username (excluding this user)
    if (dto.username) {
      const existingUsername = await this.usersRepo.findOne({ where: { username: dto.username } });
      if (existingUsername && existingUsername.id !== id) {
        throw new ForbiddenException('Username already taken');
      }
    }

    // 👇 Check unique email (excluding this user)
    if (dto.email) {
      const existingEmail = await this.usersRepo.findOne({ where: { email: dto.email } });
      if (existingEmail && existingEmail.id !== id) {
        throw new ForbiddenException('Email already registered');
      }
    }

    let user = await this.usersRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');

    // hash password if provided
    if (dto.password) {
      user.password = dto.password;
    }

    // assign simple fields
    user.username = dto.username ?? user.username;
    user.email = dto.email ?? user.email;
    user.phone_number = dto.phone_number ?? user.phone_number;
    user.role = dto.role ?? user.role;
    user.enable_google2fa = dto.enable_google2fa ?? user.enable_google2fa;
    user.google2fa_secret = dto.google2fa_secret ?? user.google2fa_secret;
    user.ip_address = dto.ip_address ?? user.ip_address;
   

    // assign relation properly
    // if (dto.company_id) {
    //   user.company_id = dto.company_id;
    //   user.company = { id: dto.company_id } as any;
    // }

    user.remember_token = dto.remember_token;
    // save and reload fully
    await this.usersRepo.save(user);

    const updatedUser = await this.usersRepo.findOne({
      where: { id },
      // relations: ['company'],
    });

    return updatedUser;
  }

  async delete(id: number, currentUser?: User) {
    if(!currentUser) {
      throw new NotFoundException('User not found');
    }

    if(!currentUser.hasRole('super_admin')) {
      throw new ForbiddenException('Only Super Admin can delete users');
    }

    await this.usersRepo.delete(id);
    return { message: 'User deleted' };
  }

  async changeRoles() {
    await this.usersRepo.update({ role: '1' }, { role: 'admin' });
    await this.usersRepo.update({ role: '2' }, { role: 'user' });
  }

  async assignCompany(userId: string, companyId: number, currentUser?: User) {
    if(!currentUser) {
      throw new NotFoundException('User not found');
    }

    if(!currentUser.hasRole('super_admin')) {
      throw new ForbiddenException('Only Super Admin can assign company to users');
    }

    const user = await this.usersRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    //user.company = { id: companyId } as any;
    return this.usersRepo.save(user);
  }

  async findUsersByCompanyId(companyId: number) {
    return this.usersRepo.find({
      //where: { company: { id: companyId } },
      // relations: ['company'],
    });
  }

  async findSuperAdmin(): Promise<User | null> {
    return this.usersRepo.findOne({
      where: { role: 'super_admin' },  // adjust field name if different
    });
  }
}

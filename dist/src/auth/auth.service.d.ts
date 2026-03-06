import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterSocietyDto, RegisterOwnerDto, LoginDto, UpdateProfileDto, ChangePasswordDto } from './dto/auth.dto';
export declare class AuthService {
    private prisma;
    private jwt;
    constructor(prisma: PrismaService, jwt: JwtService);
    registerSociety(dto: RegisterSocietyDto): Promise<{
        message: string;
        data: {
            name: string;
            email: string;
            role: import(".prisma/client").$Enums.Role;
            id: number;
        };
    }>;
    registerOwner(dto: RegisterOwnerDto): Promise<{
        message: string;
        data: {
            name: string;
            email: string;
            role: import(".prisma/client").$Enums.Role;
            id: number;
        };
    }>;
    login(dto: LoginDto): Promise<{
        message: string;
        data: {
            token: string;
            user: {
                id: number;
                name: string;
                email: string;
                phone: string;
                role: import(".prisma/client").$Enums.Role;
                avatar: string;
            };
        };
    }>;
    getProfile(userId: number): Promise<{
        data: {
            name: string;
            email: string;
            phone: string;
            role: import(".prisma/client").$Enums.Role;
            avatar: string;
            created_at: Date;
            id: number;
        };
    }>;
    updateProfile(userId: number, dto: UpdateProfileDto): Promise<{
        message: string;
        data: {
            name: string;
            email: string;
            phone: string;
            role: import(".prisma/client").$Enums.Role;
            avatar: string;
            id: number;
        };
    }>;
    changePassword(userId: number, dto: ChangePasswordDto): Promise<{
        message: string;
    }>;
}

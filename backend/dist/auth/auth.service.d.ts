import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User, UserType } from '../users/user.entity';
export declare class AuthService {
    private usersRepository;
    private jwtService;
    constructor(usersRepository: Repository<User>, jwtService: JwtService);
    register(userData: {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        phone?: string;
        userType: UserType;
    }): Promise<{
        user: User;
        token: string;
    }>;
    login(email: string, password: string): Promise<{
        user: User;
        token: string;
    }>;
    validateUser(userId: number): Promise<User>;
}

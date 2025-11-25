import { AuthService } from './auth.service';
import { UserType } from '../users/user.entity';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(userData: {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        phone?: string;
        userType: UserType;
    }): Promise<{
        user: import("../users/user.entity").User;
        token: string;
    }>;
    login(credentials: {
        email: string;
        password: string;
    }): Promise<{
        user: import("../users/user.entity").User;
        token: string;
    }>;
    getProfile(req: any): any;
    refreshToken(req: any): {
        token: string;
    };
}

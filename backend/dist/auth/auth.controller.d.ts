import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import express from 'express';
import * as currentUserDecorator from '../common/decorators/current-user.decorator';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    private setRefreshCookie;
    private clearRefreshCookie;
    register(dto: RegisterDto): Promise<{
        id: number;
        email: string;
    }>;
    login(dto: LoginDto, res: express.Response): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
        };
    }>;
    logout(user: currentUserDecorator.AuthenticatedUser, res: express.Response): Promise<{
        message: string;
    }>;
    logoutAll(userId: number, res: express.Response): Promise<{
        message: string;
        revokedSessions: number;
    }>;
    getSesions(user: currentUserDecorator.AuthenticatedUser): Promise<{
        isCurrent: boolean;
        id: string;
        createdAt: Date;
        userAgent: string | null;
        ipAddress: string | null;
        lastUsedAt: Date;
        expiresAt: Date;
    }[]>;
    revokeSession(user: currentUserDecorator.AuthenticatedUser, sessionId: string, res: express.Response): Promise<{
        message: string;
    }>;
    refresh(req: express.Request, res: express.Response): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
        };
    }>;
}

import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    private createAccessToken;
    register(email: string, password: string): Promise<{
        id: number;
        email: string;
    }>;
    login(email: string, password: string): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            email: string;
        };
    }>;
    logout(userId: number, sessionId: string): Promise<{
        message: string;
    }>;
    logoutAll(userId: number): Promise<{
        message: string;
        revokedSessions: number;
    }>;
    getSessions(userId: number, currentSessionId: string): Promise<{
        isCurrent: boolean;
        id: string;
        createdAt: Date;
        userAgent: string | null;
        ipAddress: string | null;
        lastUsedAt: Date;
        expiresAt: Date;
    }[]>;
    revokeSession(userId: number, sessionId: string): Promise<{
        message: string;
    }>;
    refresh(refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            email: string;
        };
    }>;
}

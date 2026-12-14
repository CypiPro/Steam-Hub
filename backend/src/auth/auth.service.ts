import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { LoginResponseDto } from './dto/login-response.dto';
import { PrismaService } from '../prisma/prisma.service';
import { exit } from 'process';
import { error } from 'console';
import { generateRefreshToken, hashRefreshToken } from './utils/refresh-token.util';
import { NotFoundError } from 'rxjs';

const ACCESS_TOKEN_TTL = '15m';
const REFRESH_TOKEN_TTL = 7 * 24 * 60 * 60 * 1000;
const ABSOLUTE_SESSION_TTL = 30 * 24 * 60 * 60 * 1000;

@Injectable()
export class AuthService {
    constructor (
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService
    ) {}

    private async createAccessToken(
        userId: number,
        email: string,
        sessionId: string
    ) {
        return this.jwtService.signAsync({
            sub: userId,
            email,
            sid: sessionId
        });
    }

    async register(email: string, password: string) {
        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await this.prisma.user.findUnique({
            where: { email: normalizedEmail },
        });

        if (existingUser) throw new ConflictException(
            "An account with this email already exists."
        );

        const passwordHash = await argon2.hash(password);
        try {
            const user = await this.prisma.user.create({
                data: {
                    email: normalizedEmail,
                    passwordHash,
                    accountGroups: {
                        create: {
                            name: "Ungrouped",
                            isDefault: true
                        }
                    }
                },
                select: {
                    id: true,
                    email: true
                }
            });
            return user;
        }
        catch (error) {
            if (error && typeof error === 'object' && 'code' in error && error.code === 'P2002')
                throw new ConflictException("An account with this email already exists.");
            throw error;
        }
    }

    async login(email: string, password: string) {
        const normalizedEmail = email.trim().toLowerCase();
        const user = await this.prisma.user.findUnique({
            where: { email: normalizedEmail },
        });
        if (!user) throw new UnauthorizedException("Invalid email address.");
        
        const passwordValid = await argon2.verify(user.passwordHash, password);
        if (!passwordValid) throw new UnauthorizedException("Invalid user password");

        const now = new Date();
        const refreshToken = generateRefreshToken();

        const session = await this.prisma.session.create({
            data: {
                userId: user.id,
                refreshTokenHash: hashRefreshToken(refreshToken),
                lastUsedAt: now,
                expiresAt: new Date(
                    Math.min(
                        now.getTime() + REFRESH_TOKEN_TTL,
                        now.getTime() + ABSOLUTE_SESSION_TTL
                    )
                )
            }
        });

        const accessToken = await this.createAccessToken(
            user.id, user.email, session.id
        );

        return {
            accessToken,
            refreshToken,
            user: {
                id: user.id.toString(),
                email: user.email
            }
        };
    }

    async logout(userId: number, sessionId: string) {
        const now = new Date();
        await this.prisma.session.updateMany({
            where: {
                id: sessionId,
                userId,
                revokedAt: null
            },
            data: {
                revokedAt: now
            }
        });
        return { message: "Successfully logged out" };
    }

    async logoutAll(userId: number) {
        const now = new Date();
        const result = await this.prisma.session.updateMany({
            where: {
                userId,
                revokedAt: null
            },
            data: {
                revokedAt: now
            }
        });

        return {
            message: "Successfully logged out from all devices",
            revokedSessions: result.count
        };
    }

    async getSessions(userId: number, currentSessionId: string) {
        const sessions = await this.prisma.session.findMany({
            where: {
                userId,
                revokedAt: null,
                expiresAt: { gt: new Date() }
            },
            select: {
                id: true,
                userAgent: true,
                ipAddress: true,
                createdAt: true,
                lastUsedAt: true,
                expiresAt: true
            },
            orderBy: {
                lastUsedAt: "desc"
            }
        });

        return sessions.map(session => ({
            ...session,
            isCurrent: session.id === currentSessionId
        }));
    }

    async revokeSession(userId: number, sessionId: string) {
        const result = await this.prisma.session.updateMany({
            where: {
                id: sessionId,
                userId,
                revokedAt: null
            },
            data: {
                revokedAt: new Date()
            }
        });

        if (result.count !==1) throw new NotFoundException("Session not found.");
        return { message: "Session successfully revoked." };
    }

    async refresh(refreshToken: string) {
        const tokenHash = hashRefreshToken(refreshToken);
        const now = new Date();

        const session = await this.prisma.session.findUnique({
            where: { refreshTokenHash: tokenHash },
            include: {
                user: {
                    select: {
                        id: true,
                        email: true
                    }
                }
            }
        });

        if (!session || session.revokedAt !== null || session.expiresAt <= now || 
            session.createdAt.getTime() + ABSOLUTE_SESSION_TTL <= now.getTime()
        ) throw new UnauthorizedException("Invalid or expired session.");

        const newRefreshToken = generateRefreshToken();
        const absoluteExpiry = new Date(session.createdAt.getTime() + ABSOLUTE_SESSION_TTL);

        const newExpiry = new Date(Math.min(
            now.getTime() + REFRESH_TOKEN_TTL,
            absoluteExpiry.getTime()
        ));

        const updated = await this.prisma.session.updateMany({
            where: {
                id: session.id,
                refreshTokenHash: tokenHash,
                revokedAt: null,
                expiresAt: { gt: now },
            },
            data: {
                refreshTokenHash: hashRefreshToken(newRefreshToken),
                lastUsedAt: now,
                expiresAt: newExpiry
            }
        });
        if (updated.count !== 1) throw new UnauthorizedException("Refresh token is no longer valid");
        
        const accessToken = await this.createAccessToken(
            session.user.id,
            session.user.email,
            session.id
        );
        
        return {
            accessToken,
            refreshToken: newRefreshToken,
            user: {
                id: session.user.id.toString(),
                email: session.user.email
            }
        };
    }
}

// @Injectable()
// export class AuthService {
//     constructor (
//         private readonly prisma: PrismaService,
//         private jwtService: JwtService,
//     ) {}

//     async register(email: string, password: string) {
//         const existingUser = await this.prisma.user.findUnique({ where: {email} });
//         if (existingUser) throw new ConflictException(
//             "There already exists an account with this email address."
//         )
        
//         const passwordHash = await argon2.hash(password)        
//         const user = await this.prisma.user.create({
//             data: {
//                 email, passwordHash,
//                 accountGroups: {
//                     create: { name: "Ungrouped", isDefault: true }
//                 }
//             }
//         });
//         return user;      
//     }

//     async login(email: string, password: string) {
//         const user = await this.prisma.user.findUnique({ where: {email} });
//         if (!user) throw new UnauthorizedException("Login credentials incorrect.")

//         const passwordValid = await argon2.verify(
//             user.passwordHash, password
//         )

//         if (!passwordValid) throw new UnauthorizedException("Invalid credentials");

//         const payload = {
//             sub: user.id,
//             email: user.email
//         };

//         return {
//             accessToken: await this.jwtService.signAsync(payload),
//             user: {
//                 id: user.id.toString(),
//                 email: user.email
//             }
//         } satisfies LoginResponseDto;
//     }
// }

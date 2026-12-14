"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const argon2 = __importStar(require("argon2"));
const prisma_service_1 = require("../prisma/prisma.service");
const refresh_token_util_1 = require("./utils/refresh-token.util");
const ACCESS_TOKEN_TTL = '15m';
const REFRESH_TOKEN_TTL = 7 * 24 * 60 * 60 * 1000;
const ABSOLUTE_SESSION_TTL = 30 * 24 * 60 * 60 * 1000;
let AuthService = class AuthService {
    prisma;
    jwtService;
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async createAccessToken(userId, email, sessionId) {
        return this.jwtService.signAsync({
            sub: userId,
            email,
            sid: sessionId
        });
    }
    async register(email, password) {
        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = await this.prisma.user.findUnique({
            where: { email: normalizedEmail },
        });
        if (existingUser)
            throw new common_1.ConflictException("An account with this email already exists.");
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
                throw new common_1.ConflictException("An account with this email already exists.");
            throw error;
        }
    }
    async login(email, password) {
        const normalizedEmail = email.trim().toLowerCase();
        const user = await this.prisma.user.findUnique({
            where: { email: normalizedEmail },
        });
        if (!user)
            throw new common_1.UnauthorizedException("Invalid email address.");
        const passwordValid = await argon2.verify(user.passwordHash, password);
        if (!passwordValid)
            throw new common_1.UnauthorizedException("Invalid user password");
        const now = new Date();
        const refreshToken = (0, refresh_token_util_1.generateRefreshToken)();
        const session = await this.prisma.session.create({
            data: {
                userId: user.id,
                refreshTokenHash: (0, refresh_token_util_1.hashRefreshToken)(refreshToken),
                lastUsedAt: now,
                expiresAt: new Date(Math.min(now.getTime() + REFRESH_TOKEN_TTL, now.getTime() + ABSOLUTE_SESSION_TTL))
            }
        });
        const accessToken = await this.createAccessToken(user.id, user.email, session.id);
        return {
            accessToken,
            refreshToken,
            user: {
                id: user.id.toString(),
                email: user.email
            }
        };
    }
    async logout(userId, sessionId) {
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
    async logoutAll(userId) {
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
    async getSessions(userId, currentSessionId) {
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
    async revokeSession(userId, sessionId) {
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
        if (result.count !== 1)
            throw new common_1.NotFoundException("Session not found.");
        return { message: "Session successfully revoked." };
    }
    async refresh(refreshToken) {
        const tokenHash = (0, refresh_token_util_1.hashRefreshToken)(refreshToken);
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
            session.createdAt.getTime() + ABSOLUTE_SESSION_TTL <= now.getTime())
            throw new common_1.UnauthorizedException("Invalid or expired session.");
        const newRefreshToken = (0, refresh_token_util_1.generateRefreshToken)();
        const absoluteExpiry = new Date(session.createdAt.getTime() + ABSOLUTE_SESSION_TTL);
        const newExpiry = new Date(Math.min(now.getTime() + REFRESH_TOKEN_TTL, absoluteExpiry.getTime()));
        const updated = await this.prisma.session.updateMany({
            where: {
                id: session.id,
                refreshTokenHash: tokenHash,
                revokedAt: null,
                expiresAt: { gt: now },
            },
            data: {
                refreshTokenHash: (0, refresh_token_util_1.hashRefreshToken)(newRefreshToken),
                lastUsedAt: now,
                expiresAt: newExpiry
            }
        });
        if (updated.count !== 1)
            throw new common_1.UnauthorizedException("Refresh token is no longer valid");
        const accessToken = await this.createAccessToken(session.user.id, session.user.email, session.id);
        return {
            accessToken,
            refreshToken: newRefreshToken,
            user: {
                id: session.user.id.toString(),
                email: session.user.email
            }
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map
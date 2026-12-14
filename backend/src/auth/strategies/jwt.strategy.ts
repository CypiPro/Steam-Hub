import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../../prisma/prisma.service';

// @Injectable()
// export class JwtStrategy extends PassportStrategy(Strategy) {
//     constructor(configService: ConfigService) {
//         super({
//             jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
//             ignoreExpiration: false,
//             secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
//         });
//     }

//     async validate(payload: { sub: string, email: string }) {
//         return {
//             userId: payload.sub,
//             email: payload.email
//         };
//     }
// }

interface JwtPayload {
    sub: number;
    sid: string;
    email: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor (
        configService: ConfigService,
        private readonly prisma: PrismaService
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.getOrThrow<string>('JWT_SECRET')
        });
    }

    async validate(payload: JwtPayload) {
        const session = await this.prisma.session.findFirst({
            where: {
                id: payload.sid,
                userId: payload.sub,
                revokedAt: null,
                expiresAt: { gt: new Date() },
            },
            select: {
                id: true,
                userId: true,
                user: {
                    select: {
                        email: true
                    }
                }
            }
        });

        if (!session) throw new UnauthorizedException("Session is no longer active");
        return {
            userId: session.userId,
            email: session.user.email,
            sessionId: session.id
        };
    }
}
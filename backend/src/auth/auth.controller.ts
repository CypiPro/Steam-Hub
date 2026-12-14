import { Body, Controller, Delete, Get, Param, Post, Req, Res, UnauthorizedException, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ApiBadGatewayResponse, ApiBadRequestResponse, ApiBearerAuth, ApiConflictResponse, ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { LoginResponseDto } from './dto/login-response.dto';
import express from 'express';
import * as currentUserDecorator from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { UnauthorizedResponseOptions } from '../common/responses/unauthorized-response.options';

const REFRESH_COOKIE = 'refreshToken';
const REFRESH_COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

// @ApiBearerAuth('jwt')
// @UseGuards(JwtAuthGuard)
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    private setRefreshCookie(res: express.Response, token: string) {
        res.cookie(REFRESH_COOKIE, token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            path: '/auth',
            maxAge: REFRESH_COOKIE_MAX_AGE
        });
        console.log('Set-Cookie header:', res.getHeader('Set-Cookie'));
    }

    private clearRefreshCookie(res: express.Response) {
        res.clearCookie(REFRESH_COOKIE, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            path: '/auth'
        });
    }

    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Post('register')
    @ApiOperation({
        summary: 'Register a new user',
        description: 'Creates a new Steam Hub user account.',
    })
    @ApiCreatedResponse({
        description: 'User successfully registered.',
    })
    @ApiBadRequestResponse({
        description: 'Invalid registration data.',
    })
    @ApiConflictResponse({
        description: 'An account with this email already exists.',
    })
    @ApiBadGatewayResponse({
        description: 'Database error.'
    })

    register(@Body() dto: RegisterDto) {
        return this.authService.register(
            dto.email,
            dto.password
        );
    }

    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Post('login')
    @ApiOperation({
        summary: 'Log in',
        description: 'Authenticates a user and returns an access token.',
    })
    @ApiOkResponse({
        description: 'User successfully authenticated.',
        type: LoginResponseDto
    })
    @ApiBadRequestResponse({
        description: 'Invalid request data.',
    })
    @ApiUnauthorizedResponse({
        description: 'Invalid email or password.',
    })
    @ApiBadGatewayResponse({
        description: `Database error.`
    })

    async login(
        @Body() dto: LoginDto,
        @Res({ passthrough: true }) res: express.Response
    ) {
        const result = await this.authService.login(
            dto.email,
            dto.password
        );

        this.setRefreshCookie(res, result.refreshToken);
        return {
            accessToken: result.accessToken,
            user: result.user
        };
    }

    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Post('logout')
    @ApiBearerAuth('jwt')
    @UseGuards(JwtAuthGuard)
    @ApiOperation({
        summary: "Log out from the current session"
    })
    @ApiOkResponse({
        description: "Successfully logged out"
    })
    @ApiBadGatewayResponse({
        description: "Database error"
    })
    @ApiUnauthorizedResponse(UnauthorizedResponseOptions)
    
    async logout(
        @currentUserDecorator.CurrentUser() user: currentUserDecorator.AuthenticatedUser,
        @Res({ passthrough: true }) res: express.Response
    ) {
        const result = await this.authService.logout(
            user.userId, user.sessionId
        );
        this.clearRefreshCookie(res);
        return result;
    }
    
    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Post('logout-all')
    @ApiBearerAuth('jwt')
    @UseGuards(JwtAuthGuard)
    @ApiOperation({
        summary: "Log out from all sessions"
    })
    @ApiOkResponse({
        description: "Successfully logged out"
    })
    @ApiBadGatewayResponse({
        description: "Database error"
    })
    @ApiUnauthorizedResponse(UnauthorizedResponseOptions)

    async logoutAll(
        @currentUserDecorator.CurrentUser('userId') userId: number,
        @Res({ passthrough: true }) res: express.Response
    ) {
        const result = await this.authService.logoutAll(userId);
        this.clearRefreshCookie(res);
        return result;
    }
    
    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Get('sessions')
    @ApiBearerAuth('jwt')
    @UseGuards(JwtAuthGuard)
    @ApiOperation({
        summary: "Get all active sessions"
    })
    @ApiOkResponse({
        description: "Successfully retrieved session info"
    })
    @ApiBadGatewayResponse({
        description: "Database error"
    })
    @ApiUnauthorizedResponse(UnauthorizedResponseOptions)
    async getSesions(
        @currentUserDecorator.CurrentUser() user: currentUserDecorator.AuthenticatedUser
    ) {
        return this.authService.getSessions(
            user.userId,
            user.sessionId
        );
    }
    
    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Delete('sessions/:id')
    @ApiBearerAuth('jwt')
    @UseGuards(JwtAuthGuard)
    @ApiOperation({
        summary: "Revoke a session by ID"
    })
    @ApiOkResponse({
        description: "Session revoked"  
    })
    @ApiBadGatewayResponse({
        description: "Database error"
    })
    @ApiUnauthorizedResponse(UnauthorizedResponseOptions)

    async revokeSession(
        @currentUserDecorator.CurrentUser() user: currentUserDecorator.AuthenticatedUser,
        @Param('id') sessionId: string,
        @Res({ passthrough: true }) res: express.Response
    ) {
        const result = await this.authService.revokeSession(
            user.userId,
            sessionId
        );
        return result;
    }
    
    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Post('refresh')
    @ApiOperation({
        summary: 'Refresh access token',
        description: 'Uses the refresh token stored in an HttpOnly cookie to issue a new access token and rotate the refresh token.'
    })
    @ApiOkResponse({
        description: 'Tokens successfully refreshed.'
    })
    @ApiBadGatewayResponse({
        description: "Database error"
    })
    @ApiUnauthorizedResponse({
        description: 'Refresh token is missing, invalid, or expired.'
    })
    async refresh(
        @Req() req: express.Request,
        @Res({ passthrough: true }) res: express.Response
    ) {
        const refreshToken = req.cookies?.refreshToken;

        if (!refreshToken || typeof refreshToken !== 'string') {
            throw new UnauthorizedException('Refresh token is missing.');
        }

        const result = await this.authService.refresh(refreshToken);

        this.setRefreshCookie(res, result.refreshToken);

        return {
            accessToken: result.accessToken,
            user: result.user
        };
}
}

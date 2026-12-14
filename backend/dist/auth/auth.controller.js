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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const auth_service_1 = require("./auth.service");
const register_dto_1 = require("./dto/register.dto");
const login_dto_1 = require("./dto/login.dto");
const swagger_1 = require("@nestjs/swagger");
const login_response_dto_1 = require("./dto/login-response.dto");
const express_1 = __importDefault(require("express"));
const currentUserDecorator = __importStar(require("../common/decorators/current-user.decorator"));
const jwt_auth_guard_1 = require("./guards/jwt-auth.guard");
const unauthorized_response_options_1 = require("../common/responses/unauthorized-response.options");
const REFRESH_COOKIE = 'refreshToken';
const REFRESH_COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000;
let AuthController = class AuthController {
    authService;
    constructor(authService) {
        this.authService = authService;
    }
    setRefreshCookie(res, token) {
        res.cookie(REFRESH_COOKIE, token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            path: '/auth',
            maxAge: REFRESH_COOKIE_MAX_AGE
        });
        console.log('Set-Cookie header:', res.getHeader('Set-Cookie'));
    }
    clearRefreshCookie(res) {
        res.clearCookie(REFRESH_COOKIE, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            path: '/auth'
        });
    }
    register(dto) {
        return this.authService.register(dto.email, dto.password);
    }
    async login(dto, res) {
        const result = await this.authService.login(dto.email, dto.password);
        this.setRefreshCookie(res, result.refreshToken);
        return {
            accessToken: result.accessToken,
            user: result.user
        };
    }
    async logout(user, res) {
        const result = await this.authService.logout(user.userId, user.sessionId);
        this.clearRefreshCookie(res);
        return result;
    }
    async logoutAll(userId, res) {
        const result = await this.authService.logoutAll(userId);
        this.clearRefreshCookie(res);
        return result;
    }
    async getSesions(user) {
        return this.authService.getSessions(user.userId, user.sessionId);
    }
    async revokeSession(user, sessionId, res) {
        const result = await this.authService.revokeSession(user.userId, sessionId);
        return result;
    }
    async refresh(req, res) {
        const refreshToken = req.cookies?.refreshToken;
        if (!refreshToken || typeof refreshToken !== 'string') {
            throw new common_1.UnauthorizedException('Refresh token is missing.');
        }
        const result = await this.authService.refresh(refreshToken);
        this.setRefreshCookie(res, result.refreshToken);
        return {
            accessToken: result.accessToken,
            user: result.user
        };
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)('register'),
    (0, swagger_1.ApiOperation)({
        summary: 'Register a new user',
        description: 'Creates a new Steam Hub user account.',
    }),
    (0, swagger_1.ApiCreatedResponse)({
        description: 'User successfully registered.',
    }),
    (0, swagger_1.ApiBadRequestResponse)({
        description: 'Invalid registration data.',
    }),
    (0, swagger_1.ApiConflictResponse)({
        description: 'An account with this email already exists.',
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: 'Database error.'
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [register_dto_1.RegisterDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "register", null);
__decorate([
    (0, common_1.Post)('login'),
    (0, swagger_1.ApiOperation)({
        summary: 'Log in',
        description: 'Authenticates a user and returns an access token.',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'User successfully authenticated.',
        type: login_response_dto_1.LoginResponseDto
    }),
    (0, swagger_1.ApiBadRequestResponse)({
        description: 'Invalid request data.',
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        description: 'Invalid email or password.',
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: `Database error.`
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_dto_1.LoginDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Post)('logout'),
    (0, swagger_1.ApiBearerAuth)('jwt'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: "Log out from the current session"
    }),
    (0, swagger_1.ApiOkResponse)({
        description: "Successfully logged out"
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: "Database error"
    }),
    (0, swagger_1.ApiUnauthorizedResponse)(unauthorized_response_options_1.UnauthorizedResponseOptions),
    __param(0, currentUserDecorator.CurrentUser()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    (0, common_1.Post)('logout-all'),
    (0, swagger_1.ApiBearerAuth)('jwt'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: "Log out from all sessions"
    }),
    (0, swagger_1.ApiOkResponse)({
        description: "Successfully logged out"
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: "Database error"
    }),
    (0, swagger_1.ApiUnauthorizedResponse)(unauthorized_response_options_1.UnauthorizedResponseOptions),
    __param(0, currentUserDecorator.CurrentUser('userId')),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logoutAll", null);
__decorate([
    (0, common_1.Get)('sessions'),
    (0, swagger_1.ApiBearerAuth)('jwt'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: "Get all active sessions"
    }),
    (0, swagger_1.ApiOkResponse)({
        description: "Successfully retrieved session info"
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: "Database error"
    }),
    (0, swagger_1.ApiUnauthorizedResponse)(unauthorized_response_options_1.UnauthorizedResponseOptions),
    __param(0, currentUserDecorator.CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "getSesions", null);
__decorate([
    (0, common_1.Delete)('sessions/:id'),
    (0, swagger_1.ApiBearerAuth)('jwt'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({
        summary: "Revoke a session by ID"
    }),
    (0, swagger_1.ApiOkResponse)({
        description: "Session revoked"
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: "Database error"
    }),
    (0, swagger_1.ApiUnauthorizedResponse)(unauthorized_response_options_1.UnauthorizedResponseOptions),
    __param(0, currentUserDecorator.CurrentUser()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "revokeSession", null);
__decorate([
    (0, common_1.Post)('refresh'),
    (0, swagger_1.ApiOperation)({
        summary: 'Refresh access token',
        description: 'Uses the refresh token stored in an HttpOnly cookie to issue a new access token and rotate the refresh token.'
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Tokens successfully refreshed.'
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: "Database error"
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        description: 'Refresh token is missing, invalid, or expired.'
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map
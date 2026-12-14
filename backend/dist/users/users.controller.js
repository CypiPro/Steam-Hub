"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("./users.service");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const delete_account_response_dto_1 = require("../steam-accounts/dto/delete-account-response.dto");
const get_user_response_dto_1 = require("./dto/get-user-response.dto");
const unauthorized_response_options_1 = require("../common/responses/unauthorized-response.options");
let UsersController = class UsersController {
    usersService;
    constructor(usersService) {
        this.usersService = usersService;
    }
    getMe(userId) {
        return this.usersService.getUser(userId);
    }
    patchMe(userId) {
        return this.usersService.patchUser(userId);
    }
    deleteUser(userId) {
        return this.usersService.deleteUser(userId);
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Get)('me'),
    (0, swagger_1.ApiOperation)({
        summary: "Get current users data",
    }),
    (0, swagger_1.ApiOkResponse)({
        description: "Successfully retrieved account user info.",
        type: get_user_response_dto_1.GetUserResponseDto
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: "No user data found."
    }),
    (0, swagger_1.ApiUnauthorizedResponse)(unauthorized_response_options_1.UnauthorizedResponseOptions),
    __param(0, (0, current_user_decorator_1.CurrentUser)("userId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "getMe", null);
__decorate([
    (0, common_1.Patch)('me'),
    (0, swagger_1.ApiOperation)({
        summary: "Update current users data"
    }),
    (0, swagger_1.ApiOkResponse)({
        summary: "Data update successful"
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: "Database error."
    }),
    (0, swagger_1.ApiUnauthorizedResponse)(unauthorized_response_options_1.UnauthorizedResponseOptions),
    __param(0, (0, current_user_decorator_1.CurrentUser)("userId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "patchMe", null);
__decorate([
    (0, common_1.Delete)('me'),
    (0, swagger_1.ApiOperation)({
        summary: "Delete current users account"
    }),
    (0, swagger_1.ApiOkResponse)({
        description: "Succesfully deleted users account.",
        type: delete_account_response_dto_1.DeleteAccountResponseDto
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: "Database error."
    }),
    (0, swagger_1.ApiUnauthorizedResponse)(unauthorized_response_options_1.UnauthorizedResponseOptions),
    __param(0, (0, current_user_decorator_1.CurrentUser)("userId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "deleteUser", null);
exports.UsersController = UsersController = __decorate([
    (0, common_1.Controller)('users'),
    (0, swagger_1.ApiBearerAuth)('jwt'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], UsersController);
//# sourceMappingURL=users.controller.js.map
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
exports.SteamAccountsController = void 0;
const common_1 = require("@nestjs/common");
const steam_accounts_service_1 = require("./steam-accounts.service");
const swagger_1 = require("@nestjs/swagger");
const steam_id_pipe_1 = require("../common/pipes/steam-id.pipe");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const swagger_examples_1 = require("../common/constants/swagger-examples");
const swagger_schemas_1 = require("../common/constants/swagger-schemas");
const put_account_dto_1 = require("./dto/put-account.dto");
const get_account_response_dto_1 = require("./dto/get-account-response.dto");
const unauthorized_response_options_1 = require("../common/responses/unauthorized-response.options");
let SteamAccountsController = class SteamAccountsController {
    steamAccountsService;
    constructor(steamAccountsService) {
        this.steamAccountsService = steamAccountsService;
    }
    getAccountInfo(userId) {
        return this.steamAccountsService.getAccounts(userId);
    }
    getAccounts(userId, steamId) {
        return this.steamAccountsService.getAccountInfo(userId, steamId);
    }
    postAccount(userId, steamId) {
        return this.steamAccountsService.postAccount(userId, steamId);
    }
    putAccount(userId, steamId, query) {
        return this.steamAccountsService.putAccount(userId, steamId, query.nameAlias, query.groupId);
    }
    deleteAccount(userId, steamId) {
        return this.steamAccountsService.deleteAccount(userId, steamId);
    }
};
exports.SteamAccountsController = SteamAccountsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: "Get linked steam accounts",
        description: "Returns all steam accounts that current user has linked to their account."
    }),
    (0, swagger_1.ApiOkResponse)({
        description: "Successfully retrieved accounts."
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: "Database error"
    }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SteamAccountsController.prototype, "getAccountInfo", null);
__decorate([
    (0, common_1.Get)("/:steamId"),
    (0, swagger_1.ApiOperation)({
        summary: "Get detailed account info",
        description: "Returns more in-depth information about a singular steam account."
    }),
    (0, swagger_1.ApiOkResponse)({
        description: "Successfully retrieved account info.",
        type: get_account_response_dto_1.GetAccountResponseDto
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: "Could not find specified account."
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: "Steam API error"
    }),
    (0, swagger_1.ApiUnauthorizedResponse)(unauthorized_response_options_1.UnauthorizedResponseOptions),
    (0, swagger_1.ApiParam)({
        name: 'steamId',
        description: "SteamID64 of the account to return the details of",
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleSteamIds),
        type: String,
        schema: swagger_schemas_1.SchemaSteamId,
        required: true
    }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('userId')),
    __param(1, (0, common_1.Param)('steamId', steam_id_pipe_1.SteamIdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", void 0)
], SteamAccountsController.prototype, "getAccounts", null);
__decorate([
    (0, common_1.Post)("/:steamId"),
    (0, swagger_1.ApiOperation)({
        summary: "Link a steam account",
        description: "Links the provided steam account to the current users account."
    }),
    (0, swagger_1.ApiOkResponse)({
        description: "Account successfully linked"
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: "Database error"
    }),
    (0, swagger_1.ApiUnauthorizedResponse)(unauthorized_response_options_1.UnauthorizedResponseOptions),
    (0, swagger_1.ApiParam)({
        name: 'steamId',
        description: "SteamID64 of the account to link",
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleSteamIds),
        type: String,
        schema: swagger_schemas_1.SchemaSteamId,
        required: true
    }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('userId')),
    __param(1, (0, common_1.Param)('steamId', steam_id_pipe_1.SteamIdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", void 0)
], SteamAccountsController.prototype, "postAccount", null);
__decorate([
    (0, common_1.Put)("/:steamId"),
    (0, swagger_1.ApiOperation)({
        summary: "Edit account details",
        description: "Allows for changing certain linked steam account details. Does not make any changes steam-side."
    }),
    (0, swagger_1.ApiOkResponse)({
        description: "Account edit successful"
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: "Database error"
    }),
    (0, swagger_1.ApiUnauthorizedResponse)(unauthorized_response_options_1.UnauthorizedResponseOptions),
    (0, swagger_1.ApiParam)({
        name: 'steamId',
        description: "SteamID64 of the account to edit the details of",
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleSteamIds),
        type: String,
        schema: swagger_schemas_1.SchemaSteamId,
        required: true
    }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('userId')),
    __param(1, (0, common_1.Param)('steamId', steam_id_pipe_1.SteamIdPipe)),
    __param(2, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String, put_account_dto_1.PutAccountDto]),
    __metadata("design:returntype", void 0)
], SteamAccountsController.prototype, "putAccount", null);
__decorate([
    (0, common_1.Delete)("/:steamId"),
    (0, swagger_1.ApiOperation)({
        summary: "Unlink steam account",
        description: "Unlinks the provided steam account from the current users account."
    }),
    (0, swagger_1.ApiOkResponse)({
        description: "Account successfully unlinked"
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: "Database error"
    }),
    (0, swagger_1.ApiUnauthorizedResponse)(unauthorized_response_options_1.UnauthorizedResponseOptions),
    (0, swagger_1.ApiParam)({
        name: 'steamId',
        description: "SteamID64 of the account to unlink",
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleSteamIds),
        type: String,
        schema: swagger_schemas_1.SchemaSteamId,
        required: true
    }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('userId')),
    __param(1, (0, common_1.Param)('steamId', steam_id_pipe_1.SteamIdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", void 0)
], SteamAccountsController.prototype, "deleteAccount", null);
exports.SteamAccountsController = SteamAccountsController = __decorate([
    (0, common_1.Controller)('steam-accounts'),
    (0, swagger_1.ApiBearerAuth)('jwt'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [steam_accounts_service_1.SteamAccountsService])
], SteamAccountsController);
//# sourceMappingURL=steam-accounts.controller.js.map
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SteamAccountsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const steam_api_service_1 = require("../steam-api/steam-api.service");
let SteamAccountsService = class SteamAccountsService {
    prisma;
    steamApi;
    constructor(prisma, steamApi) {
        this.prisma = prisma;
        this.steamApi = steamApi;
    }
    async getAccounts(userId) {
        const accounts = await this.prisma.steamAccount.findMany({
            where: { userId }
        });
        return {
            accounts: accounts
        };
    }
    async getAccountInfo(userId, steamId) {
        const [linkedAccount, playerInfo] = await Promise.all([
            this.prisma.steamAccount.findUnique({
                where: { userId_steamId: { userId, steamId } }
            }),
            this.steamApi.getPlayerSummary(steamId)
        ]);
        if (!playerInfo)
            throw new common_1.NotFoundException("Steam account was not found");
        return {
            ...playerInfo,
            isLinked: !!linkedAccount
        };
    }
    async postAccount(userId, steamId) {
        const existingLink = await this.prisma.steamAccount.findUnique({
            where: {
                userId_steamId: { userId, steamId }
            }
        });
        if (existingLink)
            throw new common_1.ConflictException("This Steam account is already linked to your account.");
        const defaultGroup = await this.prisma.accountGroup.findFirst({
            where: {
                userId, isDefault: true
            }
        });
        if (!defaultGroup)
            throw new common_1.InternalServerErrorException("Default account group was not found");
        const link = await this.prisma.steamAccount.create({
            data: {
                steamId,
                nameAlias: steamId,
                userId,
                groupId: defaultGroup.id,
            }
        });
        return link;
    }
    async putAccount(userId, steamId, nameAlias, groupId) {
        const result = await this.prisma.steamAccount.update({
            where: { userId_steamId: { userId, steamId } },
            data: {
                ...(nameAlias !== undefined && { nameAlias }),
                ...(groupId !== undefined && { groupId })
            }
        });
        return result;
    }
    async deleteAccount(userId, steamId) {
        const result = await this.prisma.steamAccount.delete({
            where: { userId_steamId: { userId, steamId } }
        });
        return result;
    }
};
exports.SteamAccountsService = SteamAccountsService;
exports.SteamAccountsService = SteamAccountsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        steam_api_service_1.SteamApiService])
], SteamAccountsService);
//# sourceMappingURL=steam-accounts.service.js.map
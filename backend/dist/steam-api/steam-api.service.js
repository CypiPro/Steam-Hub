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
exports.SteamApiService = void 0;
const common_1 = require("@nestjs/common");
const cache_manager_1 = require("@nestjs/cache-manager");
const cache_manager_2 = require("@nestjs/cache-manager");
const app_module_1 = require("../app.module");
let SteamApiService = class SteamApiService {
    cacheManager;
    constructor(cacheManager) {
        this.cacheManager = cacheManager;
    }
    async getPlayerSummary(steamId) {
        const apiKey = process.env.STEAM_API_KEY;
        if (!apiKey)
            throw new Error("STEAM_API_KEY is not configured in .env");
        const url = new URL("https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/");
        url.search = new URLSearchParams({
            key: apiKey,
            steamids: steamId
        }).toString();
        let response;
        try {
            response = await fetch(url);
        }
        catch {
            throw new common_1.BadGatewayException("Could not connect to Steam API");
        }
        if (!response.ok)
            throw new common_1.BadGatewayException(`Steam API returned status ${response.status}.`);
        const data = await response.json();
        const player = data.response.players[0];
        if (!player)
            return null;
        return {
            steamId: player.steamid,
            personaName: player.personaname,
            communityVisibilityState: player.communityvisibilitystate,
            profileUrl: player.profileurl,
            avatar: player.avatar,
            avatarMedium: player.avatarmedium,
            avatarFull: player.avatarfull,
            avatarHash: player.avatarhash
        };
    }
    async getOwnedGames(steamId, includePlayedFreeGames = true, includeFamilyLicenses = true, includeAllFreeGames = true) {
        const cacheKey = [
            'steam', 'owned-games', steamId,
            includePlayedFreeGames, includeFamilyLicenses, includeAllFreeGames
        ].join(':');
        const cached = await this.cacheManager.get(cacheKey);
        if (cached !== undefined && cached !== null)
            return cached;
        const apiKey = process.env.STEAM_API_KEY;
        if (!apiKey)
            throw new Error("STEAM_API_KEY is not configured in .env");
        const url = new URL("https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/");
        url.search = new URLSearchParams({
            key: apiKey,
            steamid: steamId,
            include_appinfo: 'true',
            include_family_licenses: includeFamilyLicenses.toString(),
            include_played_free_games: includePlayedFreeGames.toString(),
            include_all_free_games: includeAllFreeGames.toString()
        }).toString();
        let response;
        try {
            response = await fetch(url);
        }
        catch {
            throw new common_1.BadGatewayException("Could not connect to Steam API");
        }
        if (!response.ok)
            throw new common_1.BadGatewayException(`Steam API returned status ${response.status}.`);
        const data = await response.json();
        await this.cacheManager.set(cacheKey, data.response, app_module_1.CACHE_ENTRY_TTL);
        return data.response;
    }
};
exports.SteamApiService = SteamApiService;
exports.SteamApiService = SteamApiService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [cache_manager_2.Cache])
], SteamApiService);
//# sourceMappingURL=steam-api.service.js.map
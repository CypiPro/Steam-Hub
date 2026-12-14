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
exports.LibraryService = void 0;
const common_1 = require("@nestjs/common");
const steam_api_service_1 = require("../steam-api/steam-api.service");
let LibraryService = class LibraryService {
    steamApi;
    constructor(steamApi) {
        this.steamApi = steamApi;
    }
    async getLibrary(steamIds, include_played_free_games, include_family_licenses, include_all_free_games, limit = 20, offset = 0) {
        const accountLibraries = await Promise.all(steamIds.map(steamId => this.steamApi.getOwnedGames(steamId, include_played_free_games, include_family_licenses, include_all_free_games)));
        let combinedLibraryMap = new Map();
        for (let i = 0; i < accountLibraries.length; i++) {
            const steamId = steamIds[i];
            const accountGames = accountLibraries[i].games ?? [];
            for (const addedGame of accountGames) {
                const existingGame = combinedLibraryMap.get(addedGame.appid);
                const playtimeCombined = (addedGame.playtime_forever ?? 0)
                    + (addedGame.playtime_disconnected ?? 0);
                const accountData = {
                    steam_id: steamId,
                    playtime_combined: playtimeCombined,
                    family_shared: addedGame.family_shared
                };
                if (existingGame)
                    existingGame.account_specific_data.push(accountData);
                else
                    combinedLibraryMap.set(addedGame.appid, {
                        appid: addedGame.appid,
                        name: addedGame.name,
                        app_icon: `https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/apps/${addedGame.appid}/${addedGame.img_icon_url}`,
                        tile_image: `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${addedGame.appid}/library_600x900.jpg`,
                        account_specific_data: [accountData]
                    });
            }
        }
        const combinedLibrary = Array.from(combinedLibraryMap.values());
        const total = combinedLibrary.length;
        const paginatedGames = combinedLibrary.slice(offset, offset + limit);
        return {
            game_count: total,
            games: paginatedGames
        };
    }
};
exports.LibraryService = LibraryService;
exports.LibraryService = LibraryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [steam_api_service_1.SteamApiService])
], LibraryService);
//# sourceMappingURL=library.service.js.map
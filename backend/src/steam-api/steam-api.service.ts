import { BadGatewayException, Inject, Injectable } from "@nestjs/common";
import { CACHE_MANAGER } from "@nestjs/cache-manager";
import { Cache } from "@nestjs/cache-manager";
import { CACHE_ENTRY_TTL } from "../app.module";

interface SteamPlayerSummary {
    steamId: string;
    personaName: string;
    communityVisibilityState: number;
    
    profileUrl: string;
    avatar: string;
    avatarMedium: string;
    avatarFull: string;
    avatarHash: string;
}

interface SteamPlayerSummaryRaw {
    steamid: string;
    personaname: string;
    communityvisibilitystate: number;
    profileurl: string;
    avatar: string;
    avatarmedium: string;
    avatarfull: string;
    avatarhash: string;
}

interface SteamPlayerSummariesResponse {
    response: {
        players: SteamPlayerSummaryRaw[];
    };
}

interface SteamOwnedGameRaw {
    appid: number,
    name: string,

    img_icon_url: string,

    playtime_forever: number,
    playtime_windows_forever: number,
    playtime_mac_forever: number,
    playtime_linux_forever: number,
    playtime_deck_forever: number,
    playtime_disconnected: number,

    family_shared?: boolean,
    rtime_last_played: number,
}

interface SteamOwnedGamesResponse {
    response: {
        game_count: number,
        games: SteamOwnedGameRaw[];
    }
}

@Injectable()
export class SteamApiService {
    constructor(
        @Inject(CACHE_MANAGER)
        private readonly cacheManager: Cache
    ) {}
    
    async getPlayerSummary(steamId: string): Promise<SteamPlayerSummary | null> {
        const apiKey = process.env.STEAM_API_KEY;
        if (!apiKey) throw new Error("STEAM_API_KEY is not configured in .env");

        const url = new URL("https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/");
        url.search = new URLSearchParams({
            key: apiKey,
            steamids: steamId
        }).toString();

        let response: Response;

        try { response = await fetch(url); }
        catch { throw new BadGatewayException("Could not connect to Steam API"); }

        if (!response.ok) throw new BadGatewayException(`Steam API returned status ${response.status}.`);

        const data = await response.json() as SteamPlayerSummariesResponse;
        const player = data.response.players[0];

        if (!player) return null;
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

    async getOwnedGames(
        steamId: string,
        includePlayedFreeGames: boolean = true,
        includeFamilyLicenses: boolean = true,
        includeAllFreeGames: boolean = true
    ) {
        // Check for cached data
        const cacheKey = [
            'steam', 'owned-games', steamId, 
            includePlayedFreeGames, includeFamilyLicenses, includeAllFreeGames
        ].join(':');

        const cached = await this.cacheManager.get<SteamOwnedGamesResponse['response']>(cacheKey);
        if (cached !== undefined && cached !== null) 
            return cached;

        // Retrieve data normally
        const apiKey = process.env.STEAM_API_KEY;
        if (!apiKey) throw new Error("STEAM_API_KEY is not configured in .env");

        const url = new URL("https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/");
        url.search = new URLSearchParams({
            key: apiKey,
            steamid: steamId,
            include_appinfo: 'true',
            include_family_licenses: includeFamilyLicenses.toString(),
            include_played_free_games: includePlayedFreeGames.toString(),
            include_all_free_games: includeAllFreeGames.toString()
        }).toString();

        let response: Response;

        try { response = await fetch(url); }
        catch { throw new BadGatewayException("Could not connect to Steam API"); }

        if (!response.ok) throw new BadGatewayException(`Steam API returned status ${response.status}.`);

        const data = await response.json() as SteamOwnedGamesResponse;
        await this.cacheManager.set(cacheKey, data.response, CACHE_ENTRY_TTL);

        return data.response;
    }
 }
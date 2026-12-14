import { Cache } from "@nestjs/cache-manager";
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
interface SteamOwnedGameRaw {
    appid: number;
    name: string;
    img_icon_url: string;
    playtime_forever: number;
    playtime_windows_forever: number;
    playtime_mac_forever: number;
    playtime_linux_forever: number;
    playtime_deck_forever: number;
    playtime_disconnected: number;
    family_shared?: boolean;
    rtime_last_played: number;
}
export declare class SteamApiService {
    private readonly cacheManager;
    constructor(cacheManager: Cache);
    getPlayerSummary(steamId: string): Promise<SteamPlayerSummary | null>;
    getOwnedGames(steamId: string, includePlayedFreeGames?: boolean, includeFamilyLicenses?: boolean, includeAllFreeGames?: boolean): Promise<{
        game_count: number;
        games: SteamOwnedGameRaw[];
    }>;
}
export {};

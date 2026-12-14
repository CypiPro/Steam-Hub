export declare class LibraryGameAccountData {
    steam_id: string;
    playtime_combined: number;
    family_shared?: boolean;
}
export declare class LibraryGameSimple {
    appid: number;
    name: string;
    tile_image: string;
    app_icon: string;
    account_specific_data: LibraryGameAccountData[];
}
export declare class GetLibraryResultsDto {
    game_count: number;
    games: LibraryGameSimple[];
}

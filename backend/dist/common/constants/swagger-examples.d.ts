export declare function mapToSwaggerExamples<T, V = T>(obj: Record<string, {
    summary: string;
    value: T;
}>, selector?: (item: T) => V): {
    [k: string]: {
        summary: string;
        value: T | V;
    };
};
export declare const ExampleSteamAccountInfos: {
    primary: {
        summary: string;
        value: {
            steamId: string;
            personaName: string;
            communityVisibilityState: number;
            profileUrl: string;
            avatar: string;
            avatarMedium: string;
            avatarFull: string;
            avatarHash: string;
            isLinked: false;
        };
    };
    secondary: {
        summary: string;
        value: {
            steamId: string;
            personaName: string;
            communityVisibilityState: number;
            profileUrl: string;
            avatar: string;
            avatarMedium: string;
            avatarFull: string;
            avatarHash: string;
            isLinked: true;
        };
    };
};
export declare const ExampleSteamIds: {
    primary: {
        summary: string;
        value: string;
    };
    secondary: {
        summary: string;
        value: string;
    };
};
export declare const ExampleSteamIdList: string[];
export declare const ExampleApps: {
    primary: {
        summary: string;
        value: {
            appid: number;
            name: string;
            app_icon: string;
            tile_image: string;
            account_specific_data: {
                steam_id: string;
                playtime_combined: number;
            }[];
        };
    };
    secondary: {
        summary: string;
        value: {
            appid: number;
            name: string;
            app_icon: string;
            tile_image: string;
            account_specific_data: ({
                steam_id: string;
                playtime_combined: number;
                family_shared: false;
            } | {
                steam_id: string;
                playtime_combined: number;
                family_shared: true;
            })[];
        };
    };
};
export declare const ExampleAppList: {
    game_count: number;
    games: {
        appid: number;
        name: string;
        app_icon: string;
        tile_image: string;
        account_specific_data: {
            steam_id: string;
            playtime_combined: number;
        }[];
    }[];
};
export declare const ExampleAliases: {
    primary: {
        summary: string;
        value: string;
    };
    secondary: {
        summary: string;
        value: string;
    };
};
export declare const ExampleGroupIds: {
    primary: {
        summary: string;
        value: number;
    };
    secondary: {
        summary: string;
        value: number;
    };
};

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExampleGroupIds = exports.ExampleAliases = exports.ExampleAppList = exports.ExampleApps = exports.ExampleSteamIdList = exports.ExampleSteamIds = exports.ExampleSteamAccountInfos = void 0;
exports.mapToSwaggerExamples = mapToSwaggerExamples;
function mapToSwaggerExamples(obj, selector) {
    return Object.fromEntries(Object.entries(obj).map(([key, example]) => [
        key,
        {
            summary: example.summary,
            value: selector ? selector(example.value) : example.value,
        },
    ]));
}
exports.ExampleSteamAccountInfos = {
    primary: {
        summary: "`cypipro` account info",
        value: {
            steamId: "76561198807257133",
            personaName: "Cypi",
            communityVisibilityState: 3,
            profileUrl: "https://steamcommunity.com/id/CypiPro/",
            avatar: "https://avatars.steamstatic.com/cfb0c82fa8a6a60230749dffe1da9de21f7c7a3b.jpg",
            avatarMedium: "https://avatars.steamstatic.com/cfb0c82fa8a6a60230749dffe1da9de21f7c7a3b_medium.jpg",
            avatarFull: "https://avatars.steamstatic.com/cfb0c82fa8a6a60230749dffe1da9de21f7c7a3b_full.jpg",
            avatarHash: "cfb0c82fa8a6a60230749dffe1da9de21f7c7a3b",
            isLinked: false
        }
    },
    secondary: {
        summary: "`itsstarman` account info",
        value: {
            steamId: "76561198204980165",
            personaName: "Starman",
            communityVisibilityState: 3,
            profileUrl: "https://steamcommunity.com/id/ItsStarman/",
            avatar: "https://avatars.steamstatic.com/545f8acf4e5f39a5a935e22efaa854c0726f7189.jpg",
            avatarMedium: "https://avatars.steamstatic.com/545f8acf4e5f39a5a935e22efaa854c0726f7189_medium.jpg",
            avatarFull: "https://avatars.steamstatic.com/545f8acf4e5f39a5a935e22efaa854c0726f7189_full.jpg",
            avatarHash: "545f8acf4e5f39a5a935e22efaa854c0726f7189",
            isLinked: true
        }
    }
};
exports.ExampleSteamIds = {
    primary: {
        summary: "`cypipro` account steamId",
        value: "76561198807257133"
    },
    secondary: {
        summary: "`ItsStarman` account steamId",
        value: "76561198204980165"
    }
};
exports.ExampleSteamIdList = [
    exports.ExampleSteamIds.primary.value, exports.ExampleSteamIds.secondary.value
];
exports.ExampleApps = {
    primary: {
        summary: "`Half-Life` example entry",
        value: {
            appid: 70,
            name: "Half-Life",
            app_icon: "https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/apps/70/95be6d131fc61f145797317ca437c9765f24b41c",
            tile_image: "https://shared.fastly.steamstatic.com/steam/apps/70/library_600x900.jpg",
            account_specific_data: [
                {
                    steam_id: exports.ExampleSteamIds.primary.value,
                    playtime_combined: 11
                },
                {
                    steam_id: exports.ExampleSteamIds.secondary.value,
                    playtime_combined: 617
                }
            ]
        }
    },
    secondary: {
        summary: "`Portal 2` example entry",
        value: {
            appid: 620,
            name: "Portal 2",
            app_icon: "https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/apps/620/25a5a16b2423bf7487ac5340b5b0948cef48c5f8",
            tile_image: "https://shared.fastly.steamstatic.com/steam/apps/620/library_600x900.jpg",
            account_specific_data: [
                {
                    steam_id: exports.ExampleSteamIds.primary.value,
                    playtime_combined: 4072,
                    family_shared: false
                },
                {
                    steam_id: exports.ExampleSteamIds.secondary.value,
                    playtime_combined: 0,
                    family_shared: true
                }
            ]
        }
    }
};
exports.ExampleAppList = {
    game_count: 447,
    games: [
        exports.ExampleApps.primary.value,
        exports.ExampleApps.secondary.value
    ]
};
exports.ExampleAliases = {
    primary: {
        summary: "`cypipro` example alias",
        value: "Cypi"
    },
    secondary: {
        summary: "`ItsStarman` example alias",
        value: "Starman"
    }
};
exports.ExampleGroupIds = {
    primary: {
        summary: "Example groupId",
        value: 60
    },
    secondary: {
        summary: "Example groupId",
        value: 9
    }
};
//# sourceMappingURL=swagger-examples.js.map
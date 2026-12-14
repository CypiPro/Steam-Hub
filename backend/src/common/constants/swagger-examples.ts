import { ExampleObject } from "@nestjs/swagger";
import { GetLibraryResultsDto, LibraryGameSimple } from "../../library/dto/get-library-results.dto";
import { GetAccountResponseDto } from "../../steam-accounts/dto/get-account-response.dto";

export function mapToSwaggerExamples<T, V = T>(
    obj: Record<string, { summary: string; value: T }>,
    selector?: (item: T) => V,
) {
    return Object.fromEntries(
        Object.entries(obj).map(([key, example]) => [
            key,
            {
                summary: example.summary,
                value: selector ? selector(example.value) : example.value,
            },
        ]),
    );
}

export const ExampleSteamAccountInfos = {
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
        } satisfies GetAccountResponseDto
    } satisfies ExampleObject,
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
        } satisfies GetAccountResponseDto
    } satisfies ExampleObject
}

export const ExampleSteamIds = {
    primary: {
        summary: "`cypipro` account steamId",
        value: "76561198807257133"
    } satisfies ExampleObject,
    secondary: {
        summary: "`ItsStarman` account steamId",
        value: "76561198204980165"
    } satisfies ExampleObject
}

export const ExampleSteamIdList = [
    ExampleSteamIds.primary.value, ExampleSteamIds.secondary.value
];

export const ExampleApps = {
    primary: {
        summary: "`Half-Life` example entry",
        value: {
            appid: 70,
            name: "Half-Life",
            app_icon: "https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/apps/70/95be6d131fc61f145797317ca437c9765f24b41c",
            tile_image: "https://shared.fastly.steamstatic.com/steam/apps/70/library_600x900.jpg",
            account_specific_data: [
                {
                    steam_id: ExampleSteamIds.primary.value,
                    playtime_combined: 11
                },
                {
                    steam_id: ExampleSteamIds.secondary.value,
                    playtime_combined: 617
                }
            ]
        } satisfies LibraryGameSimple
    } satisfies ExampleObject,

    secondary: {
        summary: "`Portal 2` example entry",
        value: {
            appid: 620,
            name: "Portal 2",
            app_icon: "https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/apps/620/25a5a16b2423bf7487ac5340b5b0948cef48c5f8",
            tile_image: "https://shared.fastly.steamstatic.com/steam/apps/620/library_600x900.jpg",
            account_specific_data: [
                {
                    steam_id: ExampleSteamIds.primary.value,
                    playtime_combined: 4072,
                    family_shared: false
                },
                {
                    steam_id: ExampleSteamIds.secondary.value,
                    playtime_combined: 0,
                    family_shared: true
                }
            ]
        } satisfies LibraryGameSimple
    } satisfies ExampleObject
};

export const ExampleAppList = {
    game_count: 447,
    games: [
        ExampleApps.primary.value,
        ExampleApps.secondary.value
    ]
} satisfies GetLibraryResultsDto;

export const ExampleAliases = {
    primary: {
        summary: "`cypipro` example alias",
        value: "Cypi"
    } satisfies ExampleObject,
    secondary: {
        summary: "`ItsStarman` example alias",
        value: "Starman"
    } satisfies ExampleObject
};

export const ExampleGroupIds = {
    primary: {
        summary: "Example groupId",
        value: 60
    } satisfies ExampleObject,
    secondary: {
        summary: "Example groupId",
        value: 9
    } satisfies ExampleObject
};
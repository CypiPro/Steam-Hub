import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { ExampleAppList, ExampleApps, ExampleSteamIdList, ExampleSteamIds, mapToSwaggerExamples } from "../../common/constants/swagger-examples";

export class LibraryGameAccountData {
    @ApiProperty({
        description: "SteamID64 of the account from which this game can be accessed.",
        example: ExampleSteamIds.primary.value
    })
    steam_id: string;

    @ApiProperty({
        description: "Combined playtime for this game on this Steam account, in minutes.",
        example: 11
    })
    playtime_combined: number;

    @ApiPropertyOptional({
        description: "Indicates whether this game is accessed through family sharing. May be omitted when `false`.",
        example: false
    })
    family_shared?: boolean;
}

export class LibraryGameSimple {
    @ApiProperty({
        description: "Steam application `appid`.",
        examples: mapToSwaggerExamples(ExampleApps, (app: LibraryGameSimple) => app.appid)
    })
    appid: number;

    @ApiProperty({
        description: "Steam application `name`.",
        examples: mapToSwaggerExamples(ExampleApps, (app: LibraryGameSimple) => app.name)
    })
    name: string;

    // @ApiProperty({
    //     description: "Steam application `playtime_forever`",
    //     examples: mapToSwaggerExamples(ExampleApps, (app: LibraryGameSimple) => app.playtime_combined)
    // })
    // playtime_combined: number;

    // @ApiPropertyOptional({
    //     description: "Steam application `family_shared`",
    //     examples: mapToSwaggerExamples(ExampleApps, (app: LibraryGameSimple) => app.family_shared)
    // })
    // @Optional()
    // family_shared: boolean;

    @ApiProperty({
        description: "Link to the application library tile image",
        examples: mapToSwaggerExamples(ExampleApps, (app: LibraryGameSimple) => app.tile_image)
    })
    tile_image: string;

    @ApiProperty({
        description: "Link to the application library app icon",
        examples: mapToSwaggerExamples(ExampleApps, (app: LibraryGameSimple) => app.app_icon)
    })
    app_icon: string;

    // @ApiProperty({
    //     description: "List of accounts that the game can be accessed from",
    //     examples: ExampleSteamIdList
    // })
    // accounts: string[];

    @ApiProperty({
        description: "List of account specific data entries for the accounts this game can be accessed from"
    })
    account_specific_data: LibraryGameAccountData[];
}

export class GetLibraryResultsDto {
    @ApiProperty({
        description: "Total number of games matching the request.",
        example: ExampleAppList.game_count
    })
    game_count: number;

    @ApiProperty({
        description: "List of games returned by the request.",
        example: ExampleAppList.games
    })
    games: LibraryGameSimple[];
}
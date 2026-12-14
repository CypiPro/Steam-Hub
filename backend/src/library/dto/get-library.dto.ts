import { ApiPropertyOptional } from "@nestjs/swagger";
import { ArrayNotEmpty, IsArray, IsBoolean, IsIn, IsInt, IsOptional, IsString, Matches, Max, Min } from "class-validator";
import { TransformBoolean } from "../../common/decorators/transform-boolean.decorator";
import { ExampleSteamIdList } from "../../common/constants/swagger-examples";
import { Transform, Type } from "class-transformer";

export class GetLibraryDto {
    @ApiPropertyOptional({
        description: "SteamId list defining which accounts games to include in the results.",
        example: ExampleSteamIdList,
        type: [String]
    })
    @IsOptional()
    @Transform(({ value }) => {
    if (typeof value === 'string') {
        return [value];
    }
    return value;
    })
    @IsArray()
    @ArrayNotEmpty()
    @IsString({ each: true })
    @Matches(/^\d{17}$/, { each: true })
    steamIds: string[];

    @ApiPropertyOptional({
        description: "Whether to include games accessed through family sharing. Such games are marked with `family_shared` in the corresponding account-specific data. Defaults to true.",
        type: Boolean
    })
    @IsOptional()
    @TransformBoolean()
    @IsBoolean()
    include_family_licenses: boolean = true;

    @ApiPropertyOptional({
        description: "Whether to include free games the player has played. Defaults to true.",
        type: Boolean
    })
    @IsOptional()
    @TransformBoolean()
    @IsBoolean()
    include_played_free_games: boolean = true;

    @ApiPropertyOptional({
        description: "Whether to include all free games, including unplayed ones. Defaults to true.",
        type: Boolean
    })
    @IsOptional()
    @TransformBoolean()
    @IsBoolean()
    include_all_free_games: boolean = true;

    @ApiPropertyOptional({
        description: "Maximum number of unique games to return on one page. Must be between 6 and 72. Defaults to 36.",
        minimum: 6,
        maximum: 150,
        default: 36,
        example: 36
    })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(6)
    @Max(150)
    limit: number = 36;

    @ApiPropertyOptional({
        description: "Number of unique games to skip before returning the requested page. Must be a non-negative integer. Defaults to 0.",
        minimum: 0,
        default: 0
    })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(0)
    offset: number = 0;
}
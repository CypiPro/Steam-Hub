import { ApiProperty } from "@nestjs/swagger";
import { ExampleSteamAccountInfos, mapToSwaggerExamples } from "../../common/constants/swagger-examples";

export class GetAccountResponseDto {
    @ApiProperty({
        description: '',
        examples: mapToSwaggerExamples(ExampleSteamAccountInfos, (account: GetAccountResponseDto) => account.steamId),
        type: String
    })
    // @IsString()
    // @Matches(/^\d{17}$/)
    steamId: string;

    @ApiProperty({
        description: '',
        examples: mapToSwaggerExamples(ExampleSteamAccountInfos, (account: GetAccountResponseDto) => account.personaName),
        type: String
    })
    // @IsString()
    personaName: string;

    @ApiProperty({
        description: '',
        examples: mapToSwaggerExamples(ExampleSteamAccountInfos, (account: GetAccountResponseDto) => account.communityVisibilityState),
        type: Number
    })
    // @IsInt()
    communityVisibilityState: number;

    @ApiProperty({
        description: '',
        examples: mapToSwaggerExamples(ExampleSteamAccountInfos, (account: GetAccountResponseDto) => account.profileUrl),
        type: String
    })
    // @IsString()
    // @IsUrl()
    profileUrl: string;

    @ApiProperty({
        description: '',
        examples: mapToSwaggerExamples(ExampleSteamAccountInfos, (account: GetAccountResponseDto) => account.avatar),
        type: String
    })
    // @IsString()
    // @IsUrl()
    avatar: string;

    @ApiProperty({
        description: '',
        examples: mapToSwaggerExamples(ExampleSteamAccountInfos, (account: GetAccountResponseDto) => account.avatarMedium),
        type: String
    })
    // @IsString()
    // @IsUrl()
    avatarMedium: string;

    @ApiProperty({
        description: '',
        examples: mapToSwaggerExamples(ExampleSteamAccountInfos, (account: GetAccountResponseDto) => account.avatarFull),
        type: String
    })
    // @IsString()
    // @IsUrl()
    avatarFull: string;

    @ApiProperty({
        description: '',
        examples: mapToSwaggerExamples(ExampleSteamAccountInfos, (account: GetAccountResponseDto) => account.avatarHash),
        type: String
    })
    // @IsString()
    avatarHash: string;

    @ApiProperty({
        description: '',
        examples: mapToSwaggerExamples(ExampleSteamAccountInfos, (account: GetAccountResponseDto) => account.isLinked),
        type: Boolean
    })
    // @IsBoolean()
    isLinked: boolean;
}
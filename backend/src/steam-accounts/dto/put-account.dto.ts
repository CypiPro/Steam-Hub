import { ApiPropertyOptional } from "@nestjs/swagger";
import { ExampleAliases, ExampleGroupIds, mapToSwaggerExamples } from "../../common/constants/swagger-examples";
import { IsInt, IsOptional, IsString, Length } from "class-validator";

export class PutAccountDto {
    @ApiPropertyOptional({
        description: "`nameAlias` to set in the update.",
        examples: mapToSwaggerExamples(ExampleAliases),
        type: String
    })
    @IsOptional()
    @IsString()
    @Length(3, 50)
    nameAlias?: string;

    @ApiPropertyOptional({
        description: "`groupId` of the target account group after update.",
        examples: mapToSwaggerExamples(ExampleGroupIds),
        type: Number
    })
    @IsOptional()
    @IsInt()
    groupId?: number;
}
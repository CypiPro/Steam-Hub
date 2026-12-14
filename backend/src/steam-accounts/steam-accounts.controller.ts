import { Controller, Delete, Get, Param, Post, Put, Query, Request, UseGuards } from '@nestjs/common';
import { SteamAccountsService } from './steam-accounts.service';
import { ApiBadGatewayResponse, ApiBearerAuth, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { SteamIdPipe } from '../common/pipes/steam-id.pipe';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ExampleSteamIds, mapToSwaggerExamples } from '../common/constants/swagger-examples';
import { SchemaSteamId } from '../common/constants/swagger-schemas';
import { PutAccountDto } from './dto/put-account.dto';
import { GetAccountResponseDto } from './dto/get-account-response.dto';
import { DeleteAccountResponseDto } from './dto/delete-account-response.dto';
import { UnauthorizedResponseOptions } from '../common/responses/unauthorized-response.options';

@Controller('steam-accounts')
@ApiBearerAuth('jwt')
@UseGuards(JwtAuthGuard)
export class SteamAccountsController {
    constructor(private readonly steamAccountsService: SteamAccountsService) {}

    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Get()
    @ApiOperation({
        summary: "Get linked steam accounts",
        description: "Returns all steam accounts that current user has linked to their account."
    })
    @ApiOkResponse({
        description: "Successfully retrieved accounts."
    })
    @ApiBadGatewayResponse({
        description: "Database error"
    })
    getAccountInfo(@CurrentUser('userId') userId: number) {
        return this.steamAccountsService.getAccounts(userId);
    }

    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Get("/:steamId")
    @ApiOperation({
        summary: "Get detailed account info",
        description: "Returns more in-depth information about a singular steam account."
    })
    @ApiOkResponse({
        description: "Successfully retrieved account info.",
        type: GetAccountResponseDto
    })
    @ApiNotFoundResponse({
        description: "Could not find specified account."
    })
    @ApiBadGatewayResponse({
        description: "Steam API error"
    })
    @ApiUnauthorizedResponse(UnauthorizedResponseOptions)

    @ApiParam({
        name: 'steamId',
        description: "SteamID64 of the account to return the details of",
        examples: mapToSwaggerExamples(ExampleSteamIds),
        type: String,
        schema: SchemaSteamId,
        required: true
    })
    getAccounts(
        @CurrentUser('userId') userId: number,
        @Param('steamId', SteamIdPipe) steamId: string
    ) {
        return this.steamAccountsService.getAccountInfo(userId, steamId);
    }
    
    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Post("/:steamId")
    @ApiOperation({
        summary: "Link a steam account",
        description: "Links the provided steam account to the current users account."
    })
    @ApiOkResponse({
        description: "Account successfully linked"
    })
    @ApiBadGatewayResponse({
        description: "Database error"
    })
    @ApiUnauthorizedResponse(UnauthorizedResponseOptions)

    @ApiParam({
        name: 'steamId',
        description: "SteamID64 of the account to link",
        examples: mapToSwaggerExamples(ExampleSteamIds),
        type: String,
        schema: SchemaSteamId,
        required: true
    })
    postAccount(
        @CurrentUser('userId') userId: number,
        @Param('steamId', SteamIdPipe) steamId: string
    ) {
        return this.steamAccountsService.postAccount(userId, steamId);
    }
    
    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Put("/:steamId")
    @ApiOperation({
        summary: "Edit account details",
        description: "Allows for changing certain linked steam account details. Does not make any changes steam-side."
    })
    @ApiOkResponse({
        description: "Account edit successful"
    })
    @ApiBadGatewayResponse({
        description: "Database error"
    })
    @ApiUnauthorizedResponse(UnauthorizedResponseOptions)

    @ApiParam({
        name: 'steamId',
        description: "SteamID64 of the account to edit the details of",
        examples: mapToSwaggerExamples(ExampleSteamIds),
        type: String,
        schema: SchemaSteamId,
        required: true
    })
    putAccount(
        @CurrentUser('userId') userId: number,
        @Param('steamId', SteamIdPipe) steamId: string,
        @Query() query: PutAccountDto
    ) {
        return this.steamAccountsService.putAccount(userId, steamId, query.nameAlias, query.groupId);
    }
    
    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Delete("/:steamId")
    @ApiOperation({
        summary: "Unlink steam account",
        description: "Unlinks the provided steam account from the current users account."
    })
    @ApiOkResponse({
        description: "Account successfully unlinked"
    })
    @ApiBadGatewayResponse({
        description: "Database error"
    })
    @ApiUnauthorizedResponse(UnauthorizedResponseOptions)

    @ApiParam({
        name: 'steamId',
        description: "SteamID64 of the account to unlink",
        examples: mapToSwaggerExamples(ExampleSteamIds),
        type: String,
        schema: SchemaSteamId,
        required: true
    })
    deleteAccount(
        @CurrentUser('userId') userId: number,
        @Param('steamId', SteamIdPipe) steamId: string
    ) {
        return this.steamAccountsService.deleteAccount(userId, steamId);
    }
}

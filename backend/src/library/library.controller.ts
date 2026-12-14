import { Controller, Get, Query } from '@nestjs/common';
import { LibraryService } from './library.service';
import { ApiBadGatewayResponse, ApiBadRequestResponse, ApiBearerAuth, ApiOkResponse, ApiOperation, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { GetLibraryDto } from './dto/get-library.dto';
import { GetLibraryResultsDto } from './dto/get-library-results.dto';
import { UnauthorizedResponseOptions } from '../common/responses/unauthorized-response.options';

@Controller('library')
export class LibraryController {
    constructor(private readonly libraryService: LibraryService) {}
    
    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Get()
    @ApiOperation({
        summary: "Get library matching query",
        description: "Retrieves the combined library of all provided steam accounts with parameters."
    })
    @ApiOkResponse({
        description: "Successfully retrieved the game library.",
        type: GetLibraryResultsDto
    })
    @ApiBadRequestResponse({
        description: "Invalid query parameters."
    })
    @ApiBadGatewayResponse({
        description: ""
    })
    @ApiUnauthorizedResponse(UnauthorizedResponseOptions)

    getLibrary(@Query() query: GetLibraryDto) {
        return this.libraryService.getLibrary(
            query.steamIds, 
            query.include_played_free_games, 
            query.include_family_licenses, 
            query.include_all_free_games,
            query.limit,
            query.offset
        );
    }
    
}

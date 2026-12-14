import { Controller, Delete, Get, Patch, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiBadGatewayResponse, ApiBearerAuth, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { DeleteAccountResponseDto } from '../steam-accounts/dto/delete-account-response.dto';
import { GetUserResponseDto } from './dto/get-user-response.dto';
import { UnauthorizedResponseOptions } from '../common/responses/unauthorized-response.options';

@Controller('users')
@ApiBearerAuth('jwt')
@UseGuards(JwtAuthGuard)
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Get('me')
    @ApiOperation({
        summary: "Get current users data",
    })
    @ApiOkResponse({
        description: "Successfully retrieved account user info.",
        type: GetUserResponseDto
    })
    @ApiNotFoundResponse({
        description: "No user data found."
    })
    @ApiUnauthorizedResponse(UnauthorizedResponseOptions)

    getMe(@CurrentUser("userId") userId: number) {
        return this.usersService.getUser(userId);
    }

    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Patch('me')
    @ApiOperation({
        summary: "Update current users data"
    })
    @ApiOkResponse({
        summary: "Data update successful"
    })
    @ApiBadGatewayResponse({
        description: "Database error."
    })
    @ApiUnauthorizedResponse(UnauthorizedResponseOptions)

    patchMe(@CurrentUser("userId") userId: number) {
        return this.usersService.patchUser(userId);
    }

    // -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
    @Delete('me')
    @ApiOperation({
        summary: "Delete current users account"
    })
    @ApiOkResponse({
        description: "Succesfully deleted users account.",
        type: DeleteAccountResponseDto
    })
    @ApiBadGatewayResponse({
        description: "Database error."
    })
    @ApiUnauthorizedResponse(UnauthorizedResponseOptions)

    deleteUser(@CurrentUser("userId") userId: number) {
        return this.usersService.deleteUser(userId);
    }
}

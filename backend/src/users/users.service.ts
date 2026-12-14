import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { DeleteAccountResponseDto } from '../steam-accounts/dto/delete-account-response.dto';
import { GetUserResponseDto } from './dto/get-user-response.dto';

@Injectable()
export class UsersService {
    constructor(
        private readonly prisma: PrismaService
    ) {}

    async getUser(userId: number) {
        const userInfo = await this.prisma.user.findUnique({
            where: {id: userId},
            select: {
                email: true,
                accountGroups: {
                    select: {
                        name: true,
                        id: true,
                        isDefault: true,
                        createdAt: true,
                        updatedAt: true
                    }
                },
                steamAccounts: {
                    select: {
                        nameAlias: true,
                        steamId: true,
                        groupId: true,
                        addedAt: true
                    }
                },
                createdAt: true
            }
        })
        if (!userInfo) throw new NotFoundException("No user account info found.");
        return userInfo satisfies GetUserResponseDto;
    }

    patchUser(userId: number) {

    }

    async deleteUser(userId: number) {
        const result = await this.prisma.user.delete({
            where: { id: userId },
            select: {
                email: true,
                createdAt: true
            }
        })
        return result satisfies DeleteAccountResponseDto;
    }
}

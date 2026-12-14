import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SteamApiService } from '../steam-api/steam-api.service';

@Injectable()
export class SteamAccountsService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly steamApi: SteamApiService,
    ) {}
    
    async getAccounts(userId: number) {
        const accounts = await this.prisma.steamAccount.findMany({
            where: { userId }
        });
        return {
            accounts: accounts
        };
    }

    async getAccountInfo(userId: number, steamId: string) {
        const [linkedAccount, playerInfo] = await Promise.all([
            this.prisma.steamAccount.findUnique({
                where: { userId_steamId: { userId, steamId } }
            }),
            this.steamApi.getPlayerSummary(steamId)
        ])

        if (!playerInfo) throw new NotFoundException("Steam account was not found");
        return {
            ...playerInfo,
            isLinked: !!linkedAccount
        };
    }
    
    async postAccount(userId: number, steamId: string) {
        const existingLink = await this.prisma.steamAccount.findUnique({ 
            where: { 
                userId_steamId: { userId, steamId }
            } 
        });
        if (existingLink) throw new ConflictException(
            "This Steam account is already linked to your account."
        );

        const defaultGroup = await this.prisma.accountGroup.findFirst({
            where: {
                userId, isDefault: true
            }
        });

        if (!defaultGroup) throw new InternalServerErrorException(
            "Default account group was not found"
        );

        const link = await this.prisma.steamAccount.create({
            data: {
                steamId,
                nameAlias: steamId,
                userId,
                groupId: defaultGroup.id,
            }
        });

        return link;
    }

    async putAccount(userId: number, steamId: string, nameAlias?: string, groupId?: number) {
        // const linkedAccount = await this.prisma.steamAccount.findUniqueOrThrow({
        //     where: { userId_steamId: { userId, steamId } }
        // });
        // Might be an unnecessary check

        const result = await this.prisma.steamAccount.update({
            where: { userId_steamId: { userId, steamId} },
            data: {
                ... (nameAlias !== undefined && {nameAlias}),
                ... (groupId !== undefined && {groupId})
            }
        })
        return result;
    }

    async deleteAccount(userId: number, steamId: string) {
        const result = await this.prisma.steamAccount.delete({
            where: { userId_steamId: { userId, steamId } }
        })
        return result;
    }
}

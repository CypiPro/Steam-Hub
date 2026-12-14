import { PrismaService } from '../prisma/prisma.service';
import { SteamApiService } from '../steam-api/steam-api.service';
export declare class SteamAccountsService {
    private readonly prisma;
    private readonly steamApi;
    constructor(prisma: PrismaService, steamApi: SteamApiService);
    getAccounts(userId: number): Promise<{
        accounts: {
            steamId: string;
            id: number;
            nameAlias: string;
            userId: number;
            groupId: number;
            addedAt: Date;
        }[];
    }>;
    getAccountInfo(userId: number, steamId: string): Promise<{
        isLinked: boolean;
        steamId: string;
        personaName: string;
        communityVisibilityState: number;
        profileUrl: string;
        avatar: string;
        avatarMedium: string;
        avatarFull: string;
        avatarHash: string;
    }>;
    postAccount(userId: number, steamId: string): Promise<{
        steamId: string;
        id: number;
        nameAlias: string;
        userId: number;
        groupId: number;
        addedAt: Date;
    }>;
    putAccount(userId: number, steamId: string, nameAlias?: string, groupId?: number): Promise<{
        steamId: string;
        id: number;
        nameAlias: string;
        userId: number;
        groupId: number;
        addedAt: Date;
    }>;
    deleteAccount(userId: number, steamId: string): Promise<{
        steamId: string;
        id: number;
        nameAlias: string;
        userId: number;
        groupId: number;
        addedAt: Date;
    }>;
}

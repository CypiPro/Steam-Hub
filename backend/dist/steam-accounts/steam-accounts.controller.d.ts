import { SteamAccountsService } from './steam-accounts.service';
import { PutAccountDto } from './dto/put-account.dto';
export declare class SteamAccountsController {
    private readonly steamAccountsService;
    constructor(steamAccountsService: SteamAccountsService);
    getAccountInfo(userId: number): Promise<{
        accounts: {
            steamId: string;
            id: number;
            nameAlias: string;
            userId: number;
            groupId: number;
            addedAt: Date;
        }[];
    }>;
    getAccounts(userId: number, steamId: string): Promise<{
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
    putAccount(userId: number, steamId: string, query: PutAccountDto): Promise<{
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

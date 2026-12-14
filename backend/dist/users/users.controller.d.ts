import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getMe(userId: number): Promise<{
        createdAt: Date;
        steamAccounts: {
            steamId: string;
            nameAlias: string;
            groupId: number;
            addedAt: Date;
        }[];
        email: string;
        accountGroups: {
            id: number;
            name: string;
            isDefault: boolean;
            createdAt: Date;
            updatedAt: Date;
        }[];
    }>;
    patchMe(userId: number): void;
    deleteUser(userId: number): Promise<{
        createdAt: Date;
        email: string;
    }>;
}

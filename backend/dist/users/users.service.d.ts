import { PrismaService } from '../prisma/prisma.service';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getUser(userId: number): Promise<{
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
    patchUser(userId: number): void;
    deleteUser(userId: number): Promise<{
        createdAt: Date;
        email: string;
    }>;
}

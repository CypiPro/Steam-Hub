import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AccountGroupModel = runtime.Types.Result.DefaultSelection<Prisma.$AccountGroupPayload>;
export type AggregateAccountGroup = {
    _count: AccountGroupCountAggregateOutputType | null;
    _avg: AccountGroupAvgAggregateOutputType | null;
    _sum: AccountGroupSumAggregateOutputType | null;
    _min: AccountGroupMinAggregateOutputType | null;
    _max: AccountGroupMaxAggregateOutputType | null;
};
export type AccountGroupAvgAggregateOutputType = {
    id: number | null;
    userId: number | null;
};
export type AccountGroupSumAggregateOutputType = {
    id: number | null;
    userId: number | null;
};
export type AccountGroupMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    isDefault: boolean | null;
    userId: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AccountGroupMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    isDefault: boolean | null;
    userId: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AccountGroupCountAggregateOutputType = {
    id: number;
    name: number;
    isDefault: number;
    userId: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type AccountGroupAvgAggregateInputType = {
    id?: true;
    userId?: true;
};
export type AccountGroupSumAggregateInputType = {
    id?: true;
    userId?: true;
};
export type AccountGroupMinAggregateInputType = {
    id?: true;
    name?: true;
    isDefault?: true;
    userId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AccountGroupMaxAggregateInputType = {
    id?: true;
    name?: true;
    isDefault?: true;
    userId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AccountGroupCountAggregateInputType = {
    id?: true;
    name?: true;
    isDefault?: true;
    userId?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type AccountGroupAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AccountGroupWhereInput;
    orderBy?: Prisma.AccountGroupOrderByWithRelationInput | Prisma.AccountGroupOrderByWithRelationInput[];
    cursor?: Prisma.AccountGroupWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AccountGroupCountAggregateInputType;
    _avg?: AccountGroupAvgAggregateInputType;
    _sum?: AccountGroupSumAggregateInputType;
    _min?: AccountGroupMinAggregateInputType;
    _max?: AccountGroupMaxAggregateInputType;
};
export type GetAccountGroupAggregateType<T extends AccountGroupAggregateArgs> = {
    [P in keyof T & keyof AggregateAccountGroup]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAccountGroup[P]> : Prisma.GetScalarType<T[P], AggregateAccountGroup[P]>;
};
export type AccountGroupGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AccountGroupWhereInput;
    orderBy?: Prisma.AccountGroupOrderByWithAggregationInput | Prisma.AccountGroupOrderByWithAggregationInput[];
    by: Prisma.AccountGroupScalarFieldEnum[] | Prisma.AccountGroupScalarFieldEnum;
    having?: Prisma.AccountGroupScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AccountGroupCountAggregateInputType | true;
    _avg?: AccountGroupAvgAggregateInputType;
    _sum?: AccountGroupSumAggregateInputType;
    _min?: AccountGroupMinAggregateInputType;
    _max?: AccountGroupMaxAggregateInputType;
};
export type AccountGroupGroupByOutputType = {
    id: number;
    name: string;
    isDefault: boolean;
    userId: number;
    createdAt: Date;
    updatedAt: Date;
    _count: AccountGroupCountAggregateOutputType | null;
    _avg: AccountGroupAvgAggregateOutputType | null;
    _sum: AccountGroupSumAggregateOutputType | null;
    _min: AccountGroupMinAggregateOutputType | null;
    _max: AccountGroupMaxAggregateOutputType | null;
};
export type GetAccountGroupGroupByPayload<T extends AccountGroupGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AccountGroupGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AccountGroupGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AccountGroupGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AccountGroupGroupByOutputType[P]>;
}>>;
export type AccountGroupWhereInput = {
    AND?: Prisma.AccountGroupWhereInput | Prisma.AccountGroupWhereInput[];
    OR?: Prisma.AccountGroupWhereInput[];
    NOT?: Prisma.AccountGroupWhereInput | Prisma.AccountGroupWhereInput[];
    id?: Prisma.IntFilter<"AccountGroup"> | number;
    name?: Prisma.StringFilter<"AccountGroup"> | string;
    isDefault?: Prisma.BoolFilter<"AccountGroup"> | boolean;
    userId?: Prisma.IntFilter<"AccountGroup"> | number;
    createdAt?: Prisma.DateTimeFilter<"AccountGroup"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AccountGroup"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    steamAccounts?: Prisma.SteamAccountListRelationFilter;
};
export type AccountGroupOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    isDefault?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    steamAccounts?: Prisma.SteamAccountOrderByRelationAggregateInput;
};
export type AccountGroupWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    userId_name?: Prisma.AccountGroupUserIdNameCompoundUniqueInput;
    AND?: Prisma.AccountGroupWhereInput | Prisma.AccountGroupWhereInput[];
    OR?: Prisma.AccountGroupWhereInput[];
    NOT?: Prisma.AccountGroupWhereInput | Prisma.AccountGroupWhereInput[];
    name?: Prisma.StringFilter<"AccountGroup"> | string;
    isDefault?: Prisma.BoolFilter<"AccountGroup"> | boolean;
    userId?: Prisma.IntFilter<"AccountGroup"> | number;
    createdAt?: Prisma.DateTimeFilter<"AccountGroup"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AccountGroup"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    steamAccounts?: Prisma.SteamAccountListRelationFilter;
}, "id" | "userId_name">;
export type AccountGroupOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    isDefault?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.AccountGroupCountOrderByAggregateInput;
    _avg?: Prisma.AccountGroupAvgOrderByAggregateInput;
    _max?: Prisma.AccountGroupMaxOrderByAggregateInput;
    _min?: Prisma.AccountGroupMinOrderByAggregateInput;
    _sum?: Prisma.AccountGroupSumOrderByAggregateInput;
};
export type AccountGroupScalarWhereWithAggregatesInput = {
    AND?: Prisma.AccountGroupScalarWhereWithAggregatesInput | Prisma.AccountGroupScalarWhereWithAggregatesInput[];
    OR?: Prisma.AccountGroupScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AccountGroupScalarWhereWithAggregatesInput | Prisma.AccountGroupScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"AccountGroup"> | number;
    name?: Prisma.StringWithAggregatesFilter<"AccountGroup"> | string;
    isDefault?: Prisma.BoolWithAggregatesFilter<"AccountGroup"> | boolean;
    userId?: Prisma.IntWithAggregatesFilter<"AccountGroup"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AccountGroup"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"AccountGroup"> | Date | string;
};
export type AccountGroupCreateInput = {
    name: string;
    isDefault?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutAccountGroupsInput;
    steamAccounts?: Prisma.SteamAccountCreateNestedManyWithoutGroupInput;
};
export type AccountGroupUncheckedCreateInput = {
    id?: number;
    name: string;
    isDefault?: boolean;
    userId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    steamAccounts?: Prisma.SteamAccountUncheckedCreateNestedManyWithoutGroupInput;
};
export type AccountGroupUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutAccountGroupsNestedInput;
    steamAccounts?: Prisma.SteamAccountUpdateManyWithoutGroupNestedInput;
};
export type AccountGroupUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    steamAccounts?: Prisma.SteamAccountUncheckedUpdateManyWithoutGroupNestedInput;
};
export type AccountGroupCreateManyInput = {
    id?: number;
    name: string;
    isDefault?: boolean;
    userId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AccountGroupUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AccountGroupUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AccountGroupListRelationFilter = {
    every?: Prisma.AccountGroupWhereInput;
    some?: Prisma.AccountGroupWhereInput;
    none?: Prisma.AccountGroupWhereInput;
};
export type AccountGroupOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AccountGroupScalarRelationFilter = {
    is?: Prisma.AccountGroupWhereInput;
    isNot?: Prisma.AccountGroupWhereInput;
};
export type AccountGroupUserIdNameCompoundUniqueInput = {
    userId: number;
    name: string;
};
export type AccountGroupCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    isDefault?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AccountGroupAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type AccountGroupMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    isDefault?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AccountGroupMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    isDefault?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AccountGroupSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type AccountGroupCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.AccountGroupCreateWithoutUserInput, Prisma.AccountGroupUncheckedCreateWithoutUserInput> | Prisma.AccountGroupCreateWithoutUserInput[] | Prisma.AccountGroupUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.AccountGroupCreateOrConnectWithoutUserInput | Prisma.AccountGroupCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.AccountGroupCreateManyUserInputEnvelope;
    connect?: Prisma.AccountGroupWhereUniqueInput | Prisma.AccountGroupWhereUniqueInput[];
};
export type AccountGroupUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.AccountGroupCreateWithoutUserInput, Prisma.AccountGroupUncheckedCreateWithoutUserInput> | Prisma.AccountGroupCreateWithoutUserInput[] | Prisma.AccountGroupUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.AccountGroupCreateOrConnectWithoutUserInput | Prisma.AccountGroupCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.AccountGroupCreateManyUserInputEnvelope;
    connect?: Prisma.AccountGroupWhereUniqueInput | Prisma.AccountGroupWhereUniqueInput[];
};
export type AccountGroupUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.AccountGroupCreateWithoutUserInput, Prisma.AccountGroupUncheckedCreateWithoutUserInput> | Prisma.AccountGroupCreateWithoutUserInput[] | Prisma.AccountGroupUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.AccountGroupCreateOrConnectWithoutUserInput | Prisma.AccountGroupCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.AccountGroupUpsertWithWhereUniqueWithoutUserInput | Prisma.AccountGroupUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.AccountGroupCreateManyUserInputEnvelope;
    set?: Prisma.AccountGroupWhereUniqueInput | Prisma.AccountGroupWhereUniqueInput[];
    disconnect?: Prisma.AccountGroupWhereUniqueInput | Prisma.AccountGroupWhereUniqueInput[];
    delete?: Prisma.AccountGroupWhereUniqueInput | Prisma.AccountGroupWhereUniqueInput[];
    connect?: Prisma.AccountGroupWhereUniqueInput | Prisma.AccountGroupWhereUniqueInput[];
    update?: Prisma.AccountGroupUpdateWithWhereUniqueWithoutUserInput | Prisma.AccountGroupUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.AccountGroupUpdateManyWithWhereWithoutUserInput | Prisma.AccountGroupUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.AccountGroupScalarWhereInput | Prisma.AccountGroupScalarWhereInput[];
};
export type AccountGroupUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.AccountGroupCreateWithoutUserInput, Prisma.AccountGroupUncheckedCreateWithoutUserInput> | Prisma.AccountGroupCreateWithoutUserInput[] | Prisma.AccountGroupUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.AccountGroupCreateOrConnectWithoutUserInput | Prisma.AccountGroupCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.AccountGroupUpsertWithWhereUniqueWithoutUserInput | Prisma.AccountGroupUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.AccountGroupCreateManyUserInputEnvelope;
    set?: Prisma.AccountGroupWhereUniqueInput | Prisma.AccountGroupWhereUniqueInput[];
    disconnect?: Prisma.AccountGroupWhereUniqueInput | Prisma.AccountGroupWhereUniqueInput[];
    delete?: Prisma.AccountGroupWhereUniqueInput | Prisma.AccountGroupWhereUniqueInput[];
    connect?: Prisma.AccountGroupWhereUniqueInput | Prisma.AccountGroupWhereUniqueInput[];
    update?: Prisma.AccountGroupUpdateWithWhereUniqueWithoutUserInput | Prisma.AccountGroupUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.AccountGroupUpdateManyWithWhereWithoutUserInput | Prisma.AccountGroupUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.AccountGroupScalarWhereInput | Prisma.AccountGroupScalarWhereInput[];
};
export type AccountGroupCreateNestedOneWithoutSteamAccountsInput = {
    create?: Prisma.XOR<Prisma.AccountGroupCreateWithoutSteamAccountsInput, Prisma.AccountGroupUncheckedCreateWithoutSteamAccountsInput>;
    connectOrCreate?: Prisma.AccountGroupCreateOrConnectWithoutSteamAccountsInput;
    connect?: Prisma.AccountGroupWhereUniqueInput;
};
export type AccountGroupUpdateOneRequiredWithoutSteamAccountsNestedInput = {
    create?: Prisma.XOR<Prisma.AccountGroupCreateWithoutSteamAccountsInput, Prisma.AccountGroupUncheckedCreateWithoutSteamAccountsInput>;
    connectOrCreate?: Prisma.AccountGroupCreateOrConnectWithoutSteamAccountsInput;
    upsert?: Prisma.AccountGroupUpsertWithoutSteamAccountsInput;
    connect?: Prisma.AccountGroupWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AccountGroupUpdateToOneWithWhereWithoutSteamAccountsInput, Prisma.AccountGroupUpdateWithoutSteamAccountsInput>, Prisma.AccountGroupUncheckedUpdateWithoutSteamAccountsInput>;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type AccountGroupCreateWithoutUserInput = {
    name: string;
    isDefault?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    steamAccounts?: Prisma.SteamAccountCreateNestedManyWithoutGroupInput;
};
export type AccountGroupUncheckedCreateWithoutUserInput = {
    id?: number;
    name: string;
    isDefault?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    steamAccounts?: Prisma.SteamAccountUncheckedCreateNestedManyWithoutGroupInput;
};
export type AccountGroupCreateOrConnectWithoutUserInput = {
    where: Prisma.AccountGroupWhereUniqueInput;
    create: Prisma.XOR<Prisma.AccountGroupCreateWithoutUserInput, Prisma.AccountGroupUncheckedCreateWithoutUserInput>;
};
export type AccountGroupCreateManyUserInputEnvelope = {
    data: Prisma.AccountGroupCreateManyUserInput | Prisma.AccountGroupCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type AccountGroupUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.AccountGroupWhereUniqueInput;
    update: Prisma.XOR<Prisma.AccountGroupUpdateWithoutUserInput, Prisma.AccountGroupUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.AccountGroupCreateWithoutUserInput, Prisma.AccountGroupUncheckedCreateWithoutUserInput>;
};
export type AccountGroupUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.AccountGroupWhereUniqueInput;
    data: Prisma.XOR<Prisma.AccountGroupUpdateWithoutUserInput, Prisma.AccountGroupUncheckedUpdateWithoutUserInput>;
};
export type AccountGroupUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.AccountGroupScalarWhereInput;
    data: Prisma.XOR<Prisma.AccountGroupUpdateManyMutationInput, Prisma.AccountGroupUncheckedUpdateManyWithoutUserInput>;
};
export type AccountGroupScalarWhereInput = {
    AND?: Prisma.AccountGroupScalarWhereInput | Prisma.AccountGroupScalarWhereInput[];
    OR?: Prisma.AccountGroupScalarWhereInput[];
    NOT?: Prisma.AccountGroupScalarWhereInput | Prisma.AccountGroupScalarWhereInput[];
    id?: Prisma.IntFilter<"AccountGroup"> | number;
    name?: Prisma.StringFilter<"AccountGroup"> | string;
    isDefault?: Prisma.BoolFilter<"AccountGroup"> | boolean;
    userId?: Prisma.IntFilter<"AccountGroup"> | number;
    createdAt?: Prisma.DateTimeFilter<"AccountGroup"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AccountGroup"> | Date | string;
};
export type AccountGroupCreateWithoutSteamAccountsInput = {
    name: string;
    isDefault?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutAccountGroupsInput;
};
export type AccountGroupUncheckedCreateWithoutSteamAccountsInput = {
    id?: number;
    name: string;
    isDefault?: boolean;
    userId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AccountGroupCreateOrConnectWithoutSteamAccountsInput = {
    where: Prisma.AccountGroupWhereUniqueInput;
    create: Prisma.XOR<Prisma.AccountGroupCreateWithoutSteamAccountsInput, Prisma.AccountGroupUncheckedCreateWithoutSteamAccountsInput>;
};
export type AccountGroupUpsertWithoutSteamAccountsInput = {
    update: Prisma.XOR<Prisma.AccountGroupUpdateWithoutSteamAccountsInput, Prisma.AccountGroupUncheckedUpdateWithoutSteamAccountsInput>;
    create: Prisma.XOR<Prisma.AccountGroupCreateWithoutSteamAccountsInput, Prisma.AccountGroupUncheckedCreateWithoutSteamAccountsInput>;
    where?: Prisma.AccountGroupWhereInput;
};
export type AccountGroupUpdateToOneWithWhereWithoutSteamAccountsInput = {
    where?: Prisma.AccountGroupWhereInput;
    data: Prisma.XOR<Prisma.AccountGroupUpdateWithoutSteamAccountsInput, Prisma.AccountGroupUncheckedUpdateWithoutSteamAccountsInput>;
};
export type AccountGroupUpdateWithoutSteamAccountsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutAccountGroupsNestedInput;
};
export type AccountGroupUncheckedUpdateWithoutSteamAccountsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AccountGroupCreateManyUserInput = {
    id?: number;
    name: string;
    isDefault?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AccountGroupUpdateWithoutUserInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    steamAccounts?: Prisma.SteamAccountUpdateManyWithoutGroupNestedInput;
};
export type AccountGroupUncheckedUpdateWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    steamAccounts?: Prisma.SteamAccountUncheckedUpdateManyWithoutGroupNestedInput;
};
export type AccountGroupUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AccountGroupCountOutputType = {
    steamAccounts: number;
};
export type AccountGroupCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    steamAccounts?: boolean | AccountGroupCountOutputTypeCountSteamAccountsArgs;
};
export type AccountGroupCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountGroupCountOutputTypeSelect<ExtArgs> | null;
};
export type AccountGroupCountOutputTypeCountSteamAccountsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SteamAccountWhereInput;
};
export type AccountGroupSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    isDefault?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    steamAccounts?: boolean | Prisma.AccountGroup$steamAccountsArgs<ExtArgs>;
    _count?: boolean | Prisma.AccountGroupCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["accountGroup"]>;
export type AccountGroupSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    isDefault?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["accountGroup"]>;
export type AccountGroupSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    isDefault?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["accountGroup"]>;
export type AccountGroupSelectScalar = {
    id?: boolean;
    name?: boolean;
    isDefault?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type AccountGroupOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "isDefault" | "userId" | "createdAt" | "updatedAt", ExtArgs["result"]["accountGroup"]>;
export type AccountGroupInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    steamAccounts?: boolean | Prisma.AccountGroup$steamAccountsArgs<ExtArgs>;
    _count?: boolean | Prisma.AccountGroupCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AccountGroupIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type AccountGroupIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $AccountGroupPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AccountGroup";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        steamAccounts: Prisma.$SteamAccountPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        isDefault: boolean;
        userId: number;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["accountGroup"]>;
    composites: {};
};
export type AccountGroupGetPayload<S extends boolean | null | undefined | AccountGroupDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AccountGroupPayload, S>;
export type AccountGroupCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AccountGroupFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AccountGroupCountAggregateInputType | true;
};
export interface AccountGroupDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AccountGroup'];
        meta: {
            name: 'AccountGroup';
        };
    };
    findUnique<T extends AccountGroupFindUniqueArgs>(args: Prisma.SelectSubset<T, AccountGroupFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AccountGroupClient<runtime.Types.Result.GetResult<Prisma.$AccountGroupPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AccountGroupFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AccountGroupFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AccountGroupClient<runtime.Types.Result.GetResult<Prisma.$AccountGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AccountGroupFindFirstArgs>(args?: Prisma.SelectSubset<T, AccountGroupFindFirstArgs<ExtArgs>>): Prisma.Prisma__AccountGroupClient<runtime.Types.Result.GetResult<Prisma.$AccountGroupPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AccountGroupFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AccountGroupFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AccountGroupClient<runtime.Types.Result.GetResult<Prisma.$AccountGroupPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AccountGroupFindManyArgs>(args?: Prisma.SelectSubset<T, AccountGroupFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AccountGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AccountGroupCreateArgs>(args: Prisma.SelectSubset<T, AccountGroupCreateArgs<ExtArgs>>): Prisma.Prisma__AccountGroupClient<runtime.Types.Result.GetResult<Prisma.$AccountGroupPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AccountGroupCreateManyArgs>(args?: Prisma.SelectSubset<T, AccountGroupCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AccountGroupCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AccountGroupCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AccountGroupPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AccountGroupDeleteArgs>(args: Prisma.SelectSubset<T, AccountGroupDeleteArgs<ExtArgs>>): Prisma.Prisma__AccountGroupClient<runtime.Types.Result.GetResult<Prisma.$AccountGroupPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AccountGroupUpdateArgs>(args: Prisma.SelectSubset<T, AccountGroupUpdateArgs<ExtArgs>>): Prisma.Prisma__AccountGroupClient<runtime.Types.Result.GetResult<Prisma.$AccountGroupPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AccountGroupDeleteManyArgs>(args?: Prisma.SelectSubset<T, AccountGroupDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AccountGroupUpdateManyArgs>(args: Prisma.SelectSubset<T, AccountGroupUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AccountGroupUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AccountGroupUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AccountGroupPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AccountGroupUpsertArgs>(args: Prisma.SelectSubset<T, AccountGroupUpsertArgs<ExtArgs>>): Prisma.Prisma__AccountGroupClient<runtime.Types.Result.GetResult<Prisma.$AccountGroupPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AccountGroupCountArgs>(args?: Prisma.Subset<T, AccountGroupCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AccountGroupCountAggregateOutputType> : number>;
    aggregate<T extends AccountGroupAggregateArgs>(args: Prisma.Subset<T, AccountGroupAggregateArgs>): Prisma.PrismaPromise<GetAccountGroupAggregateType<T>>;
    groupBy<T extends AccountGroupGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AccountGroupGroupByArgs['orderBy'];
    } : {
        orderBy?: AccountGroupGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AccountGroupGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAccountGroupGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AccountGroupFieldRefs;
}
export interface Prisma__AccountGroupClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    steamAccounts<T extends Prisma.AccountGroup$steamAccountsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AccountGroup$steamAccountsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SteamAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AccountGroupFieldRefs {
    readonly id: Prisma.FieldRef<"AccountGroup", 'Int'>;
    readonly name: Prisma.FieldRef<"AccountGroup", 'String'>;
    readonly isDefault: Prisma.FieldRef<"AccountGroup", 'Boolean'>;
    readonly userId: Prisma.FieldRef<"AccountGroup", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"AccountGroup", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"AccountGroup", 'DateTime'>;
}
export type AccountGroupFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountGroupSelect<ExtArgs> | null;
    omit?: Prisma.AccountGroupOmit<ExtArgs> | null;
    include?: Prisma.AccountGroupInclude<ExtArgs> | null;
    where: Prisma.AccountGroupWhereUniqueInput;
};
export type AccountGroupFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountGroupSelect<ExtArgs> | null;
    omit?: Prisma.AccountGroupOmit<ExtArgs> | null;
    include?: Prisma.AccountGroupInclude<ExtArgs> | null;
    where: Prisma.AccountGroupWhereUniqueInput;
};
export type AccountGroupFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountGroupSelect<ExtArgs> | null;
    omit?: Prisma.AccountGroupOmit<ExtArgs> | null;
    include?: Prisma.AccountGroupInclude<ExtArgs> | null;
    where?: Prisma.AccountGroupWhereInput;
    orderBy?: Prisma.AccountGroupOrderByWithRelationInput | Prisma.AccountGroupOrderByWithRelationInput[];
    cursor?: Prisma.AccountGroupWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AccountGroupScalarFieldEnum | Prisma.AccountGroupScalarFieldEnum[];
};
export type AccountGroupFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountGroupSelect<ExtArgs> | null;
    omit?: Prisma.AccountGroupOmit<ExtArgs> | null;
    include?: Prisma.AccountGroupInclude<ExtArgs> | null;
    where?: Prisma.AccountGroupWhereInput;
    orderBy?: Prisma.AccountGroupOrderByWithRelationInput | Prisma.AccountGroupOrderByWithRelationInput[];
    cursor?: Prisma.AccountGroupWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AccountGroupScalarFieldEnum | Prisma.AccountGroupScalarFieldEnum[];
};
export type AccountGroupFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountGroupSelect<ExtArgs> | null;
    omit?: Prisma.AccountGroupOmit<ExtArgs> | null;
    include?: Prisma.AccountGroupInclude<ExtArgs> | null;
    where?: Prisma.AccountGroupWhereInput;
    orderBy?: Prisma.AccountGroupOrderByWithRelationInput | Prisma.AccountGroupOrderByWithRelationInput[];
    cursor?: Prisma.AccountGroupWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AccountGroupScalarFieldEnum | Prisma.AccountGroupScalarFieldEnum[];
};
export type AccountGroupCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountGroupSelect<ExtArgs> | null;
    omit?: Prisma.AccountGroupOmit<ExtArgs> | null;
    include?: Prisma.AccountGroupInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AccountGroupCreateInput, Prisma.AccountGroupUncheckedCreateInput>;
};
export type AccountGroupCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AccountGroupCreateManyInput | Prisma.AccountGroupCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AccountGroupCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountGroupSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AccountGroupOmit<ExtArgs> | null;
    data: Prisma.AccountGroupCreateManyInput | Prisma.AccountGroupCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AccountGroupIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AccountGroupUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountGroupSelect<ExtArgs> | null;
    omit?: Prisma.AccountGroupOmit<ExtArgs> | null;
    include?: Prisma.AccountGroupInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AccountGroupUpdateInput, Prisma.AccountGroupUncheckedUpdateInput>;
    where: Prisma.AccountGroupWhereUniqueInput;
};
export type AccountGroupUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AccountGroupUpdateManyMutationInput, Prisma.AccountGroupUncheckedUpdateManyInput>;
    where?: Prisma.AccountGroupWhereInput;
    limit?: number;
};
export type AccountGroupUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountGroupSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AccountGroupOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AccountGroupUpdateManyMutationInput, Prisma.AccountGroupUncheckedUpdateManyInput>;
    where?: Prisma.AccountGroupWhereInput;
    limit?: number;
    include?: Prisma.AccountGroupIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AccountGroupUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountGroupSelect<ExtArgs> | null;
    omit?: Prisma.AccountGroupOmit<ExtArgs> | null;
    include?: Prisma.AccountGroupInclude<ExtArgs> | null;
    where: Prisma.AccountGroupWhereUniqueInput;
    create: Prisma.XOR<Prisma.AccountGroupCreateInput, Prisma.AccountGroupUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AccountGroupUpdateInput, Prisma.AccountGroupUncheckedUpdateInput>;
};
export type AccountGroupDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountGroupSelect<ExtArgs> | null;
    omit?: Prisma.AccountGroupOmit<ExtArgs> | null;
    include?: Prisma.AccountGroupInclude<ExtArgs> | null;
    where: Prisma.AccountGroupWhereUniqueInput;
};
export type AccountGroupDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AccountGroupWhereInput;
    limit?: number;
};
export type AccountGroup$steamAccountsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SteamAccountSelect<ExtArgs> | null;
    omit?: Prisma.SteamAccountOmit<ExtArgs> | null;
    include?: Prisma.SteamAccountInclude<ExtArgs> | null;
    where?: Prisma.SteamAccountWhereInput;
    orderBy?: Prisma.SteamAccountOrderByWithRelationInput | Prisma.SteamAccountOrderByWithRelationInput[];
    cursor?: Prisma.SteamAccountWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SteamAccountScalarFieldEnum | Prisma.SteamAccountScalarFieldEnum[];
};
export type AccountGroupDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountGroupSelect<ExtArgs> | null;
    omit?: Prisma.AccountGroupOmit<ExtArgs> | null;
    include?: Prisma.AccountGroupInclude<ExtArgs> | null;
};

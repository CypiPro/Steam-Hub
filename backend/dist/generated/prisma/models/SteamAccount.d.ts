import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SteamAccountModel = runtime.Types.Result.DefaultSelection<Prisma.$SteamAccountPayload>;
export type AggregateSteamAccount = {
    _count: SteamAccountCountAggregateOutputType | null;
    _avg: SteamAccountAvgAggregateOutputType | null;
    _sum: SteamAccountSumAggregateOutputType | null;
    _min: SteamAccountMinAggregateOutputType | null;
    _max: SteamAccountMaxAggregateOutputType | null;
};
export type SteamAccountAvgAggregateOutputType = {
    id: number | null;
    userId: number | null;
    groupId: number | null;
};
export type SteamAccountSumAggregateOutputType = {
    id: number | null;
    userId: number | null;
    groupId: number | null;
};
export type SteamAccountMinAggregateOutputType = {
    id: number | null;
    steamId: string | null;
    nameAlias: string | null;
    userId: number | null;
    groupId: number | null;
    addedAt: Date | null;
};
export type SteamAccountMaxAggregateOutputType = {
    id: number | null;
    steamId: string | null;
    nameAlias: string | null;
    userId: number | null;
    groupId: number | null;
    addedAt: Date | null;
};
export type SteamAccountCountAggregateOutputType = {
    id: number;
    steamId: number;
    nameAlias: number;
    userId: number;
    groupId: number;
    addedAt: number;
    _all: number;
};
export type SteamAccountAvgAggregateInputType = {
    id?: true;
    userId?: true;
    groupId?: true;
};
export type SteamAccountSumAggregateInputType = {
    id?: true;
    userId?: true;
    groupId?: true;
};
export type SteamAccountMinAggregateInputType = {
    id?: true;
    steamId?: true;
    nameAlias?: true;
    userId?: true;
    groupId?: true;
    addedAt?: true;
};
export type SteamAccountMaxAggregateInputType = {
    id?: true;
    steamId?: true;
    nameAlias?: true;
    userId?: true;
    groupId?: true;
    addedAt?: true;
};
export type SteamAccountCountAggregateInputType = {
    id?: true;
    steamId?: true;
    nameAlias?: true;
    userId?: true;
    groupId?: true;
    addedAt?: true;
    _all?: true;
};
export type SteamAccountAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SteamAccountWhereInput;
    orderBy?: Prisma.SteamAccountOrderByWithRelationInput | Prisma.SteamAccountOrderByWithRelationInput[];
    cursor?: Prisma.SteamAccountWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SteamAccountCountAggregateInputType;
    _avg?: SteamAccountAvgAggregateInputType;
    _sum?: SteamAccountSumAggregateInputType;
    _min?: SteamAccountMinAggregateInputType;
    _max?: SteamAccountMaxAggregateInputType;
};
export type GetSteamAccountAggregateType<T extends SteamAccountAggregateArgs> = {
    [P in keyof T & keyof AggregateSteamAccount]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSteamAccount[P]> : Prisma.GetScalarType<T[P], AggregateSteamAccount[P]>;
};
export type SteamAccountGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SteamAccountWhereInput;
    orderBy?: Prisma.SteamAccountOrderByWithAggregationInput | Prisma.SteamAccountOrderByWithAggregationInput[];
    by: Prisma.SteamAccountScalarFieldEnum[] | Prisma.SteamAccountScalarFieldEnum;
    having?: Prisma.SteamAccountScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SteamAccountCountAggregateInputType | true;
    _avg?: SteamAccountAvgAggregateInputType;
    _sum?: SteamAccountSumAggregateInputType;
    _min?: SteamAccountMinAggregateInputType;
    _max?: SteamAccountMaxAggregateInputType;
};
export type SteamAccountGroupByOutputType = {
    id: number;
    steamId: string;
    nameAlias: string;
    userId: number;
    groupId: number;
    addedAt: Date;
    _count: SteamAccountCountAggregateOutputType | null;
    _avg: SteamAccountAvgAggregateOutputType | null;
    _sum: SteamAccountSumAggregateOutputType | null;
    _min: SteamAccountMinAggregateOutputType | null;
    _max: SteamAccountMaxAggregateOutputType | null;
};
export type GetSteamAccountGroupByPayload<T extends SteamAccountGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SteamAccountGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SteamAccountGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SteamAccountGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SteamAccountGroupByOutputType[P]>;
}>>;
export type SteamAccountWhereInput = {
    AND?: Prisma.SteamAccountWhereInput | Prisma.SteamAccountWhereInput[];
    OR?: Prisma.SteamAccountWhereInput[];
    NOT?: Prisma.SteamAccountWhereInput | Prisma.SteamAccountWhereInput[];
    id?: Prisma.IntFilter<"SteamAccount"> | number;
    steamId?: Prisma.StringFilter<"SteamAccount"> | string;
    nameAlias?: Prisma.StringFilter<"SteamAccount"> | string;
    userId?: Prisma.IntFilter<"SteamAccount"> | number;
    groupId?: Prisma.IntFilter<"SteamAccount"> | number;
    addedAt?: Prisma.DateTimeFilter<"SteamAccount"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    group?: Prisma.XOR<Prisma.AccountGroupScalarRelationFilter, Prisma.AccountGroupWhereInput>;
};
export type SteamAccountOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    nameAlias?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    groupId?: Prisma.SortOrder;
    addedAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    group?: Prisma.AccountGroupOrderByWithRelationInput;
};
export type SteamAccountWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    userId_steamId?: Prisma.SteamAccountUserIdSteamIdCompoundUniqueInput;
    AND?: Prisma.SteamAccountWhereInput | Prisma.SteamAccountWhereInput[];
    OR?: Prisma.SteamAccountWhereInput[];
    NOT?: Prisma.SteamAccountWhereInput | Prisma.SteamAccountWhereInput[];
    steamId?: Prisma.StringFilter<"SteamAccount"> | string;
    nameAlias?: Prisma.StringFilter<"SteamAccount"> | string;
    userId?: Prisma.IntFilter<"SteamAccount"> | number;
    groupId?: Prisma.IntFilter<"SteamAccount"> | number;
    addedAt?: Prisma.DateTimeFilter<"SteamAccount"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    group?: Prisma.XOR<Prisma.AccountGroupScalarRelationFilter, Prisma.AccountGroupWhereInput>;
}, "id" | "userId_steamId">;
export type SteamAccountOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    nameAlias?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    groupId?: Prisma.SortOrder;
    addedAt?: Prisma.SortOrder;
    _count?: Prisma.SteamAccountCountOrderByAggregateInput;
    _avg?: Prisma.SteamAccountAvgOrderByAggregateInput;
    _max?: Prisma.SteamAccountMaxOrderByAggregateInput;
    _min?: Prisma.SteamAccountMinOrderByAggregateInput;
    _sum?: Prisma.SteamAccountSumOrderByAggregateInput;
};
export type SteamAccountScalarWhereWithAggregatesInput = {
    AND?: Prisma.SteamAccountScalarWhereWithAggregatesInput | Prisma.SteamAccountScalarWhereWithAggregatesInput[];
    OR?: Prisma.SteamAccountScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SteamAccountScalarWhereWithAggregatesInput | Prisma.SteamAccountScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"SteamAccount"> | number;
    steamId?: Prisma.StringWithAggregatesFilter<"SteamAccount"> | string;
    nameAlias?: Prisma.StringWithAggregatesFilter<"SteamAccount"> | string;
    userId?: Prisma.IntWithAggregatesFilter<"SteamAccount"> | number;
    groupId?: Prisma.IntWithAggregatesFilter<"SteamAccount"> | number;
    addedAt?: Prisma.DateTimeWithAggregatesFilter<"SteamAccount"> | Date | string;
};
export type SteamAccountCreateInput = {
    steamId: string;
    nameAlias: string;
    addedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutSteamAccountsInput;
    group: Prisma.AccountGroupCreateNestedOneWithoutSteamAccountsInput;
};
export type SteamAccountUncheckedCreateInput = {
    id?: number;
    steamId: string;
    nameAlias: string;
    userId: number;
    groupId: number;
    addedAt?: Date | string;
};
export type SteamAccountUpdateInput = {
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    nameAlias?: Prisma.StringFieldUpdateOperationsInput | string;
    addedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutSteamAccountsNestedInput;
    group?: Prisma.AccountGroupUpdateOneRequiredWithoutSteamAccountsNestedInput;
};
export type SteamAccountUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    nameAlias?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    groupId?: Prisma.IntFieldUpdateOperationsInput | number;
    addedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamAccountCreateManyInput = {
    id?: number;
    steamId: string;
    nameAlias: string;
    userId: number;
    groupId: number;
    addedAt?: Date | string;
};
export type SteamAccountUpdateManyMutationInput = {
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    nameAlias?: Prisma.StringFieldUpdateOperationsInput | string;
    addedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamAccountUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    nameAlias?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    groupId?: Prisma.IntFieldUpdateOperationsInput | number;
    addedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamAccountListRelationFilter = {
    every?: Prisma.SteamAccountWhereInput;
    some?: Prisma.SteamAccountWhereInput;
    none?: Prisma.SteamAccountWhereInput;
};
export type SteamAccountOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SteamAccountUserIdSteamIdCompoundUniqueInput = {
    userId: number;
    steamId: string;
};
export type SteamAccountCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    nameAlias?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    groupId?: Prisma.SortOrder;
    addedAt?: Prisma.SortOrder;
};
export type SteamAccountAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    groupId?: Prisma.SortOrder;
};
export type SteamAccountMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    nameAlias?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    groupId?: Prisma.SortOrder;
    addedAt?: Prisma.SortOrder;
};
export type SteamAccountMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    nameAlias?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    groupId?: Prisma.SortOrder;
    addedAt?: Prisma.SortOrder;
};
export type SteamAccountSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    groupId?: Prisma.SortOrder;
};
export type SteamAccountCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.SteamAccountCreateWithoutUserInput, Prisma.SteamAccountUncheckedCreateWithoutUserInput> | Prisma.SteamAccountCreateWithoutUserInput[] | Prisma.SteamAccountUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SteamAccountCreateOrConnectWithoutUserInput | Prisma.SteamAccountCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.SteamAccountCreateManyUserInputEnvelope;
    connect?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
};
export type SteamAccountUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.SteamAccountCreateWithoutUserInput, Prisma.SteamAccountUncheckedCreateWithoutUserInput> | Prisma.SteamAccountCreateWithoutUserInput[] | Prisma.SteamAccountUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SteamAccountCreateOrConnectWithoutUserInput | Prisma.SteamAccountCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.SteamAccountCreateManyUserInputEnvelope;
    connect?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
};
export type SteamAccountUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.SteamAccountCreateWithoutUserInput, Prisma.SteamAccountUncheckedCreateWithoutUserInput> | Prisma.SteamAccountCreateWithoutUserInput[] | Prisma.SteamAccountUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SteamAccountCreateOrConnectWithoutUserInput | Prisma.SteamAccountCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.SteamAccountUpsertWithWhereUniqueWithoutUserInput | Prisma.SteamAccountUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.SteamAccountCreateManyUserInputEnvelope;
    set?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    disconnect?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    delete?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    connect?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    update?: Prisma.SteamAccountUpdateWithWhereUniqueWithoutUserInput | Prisma.SteamAccountUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.SteamAccountUpdateManyWithWhereWithoutUserInput | Prisma.SteamAccountUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.SteamAccountScalarWhereInput | Prisma.SteamAccountScalarWhereInput[];
};
export type SteamAccountUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.SteamAccountCreateWithoutUserInput, Prisma.SteamAccountUncheckedCreateWithoutUserInput> | Prisma.SteamAccountCreateWithoutUserInput[] | Prisma.SteamAccountUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SteamAccountCreateOrConnectWithoutUserInput | Prisma.SteamAccountCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.SteamAccountUpsertWithWhereUniqueWithoutUserInput | Prisma.SteamAccountUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.SteamAccountCreateManyUserInputEnvelope;
    set?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    disconnect?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    delete?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    connect?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    update?: Prisma.SteamAccountUpdateWithWhereUniqueWithoutUserInput | Prisma.SteamAccountUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.SteamAccountUpdateManyWithWhereWithoutUserInput | Prisma.SteamAccountUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.SteamAccountScalarWhereInput | Prisma.SteamAccountScalarWhereInput[];
};
export type SteamAccountCreateNestedManyWithoutGroupInput = {
    create?: Prisma.XOR<Prisma.SteamAccountCreateWithoutGroupInput, Prisma.SteamAccountUncheckedCreateWithoutGroupInput> | Prisma.SteamAccountCreateWithoutGroupInput[] | Prisma.SteamAccountUncheckedCreateWithoutGroupInput[];
    connectOrCreate?: Prisma.SteamAccountCreateOrConnectWithoutGroupInput | Prisma.SteamAccountCreateOrConnectWithoutGroupInput[];
    createMany?: Prisma.SteamAccountCreateManyGroupInputEnvelope;
    connect?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
};
export type SteamAccountUncheckedCreateNestedManyWithoutGroupInput = {
    create?: Prisma.XOR<Prisma.SteamAccountCreateWithoutGroupInput, Prisma.SteamAccountUncheckedCreateWithoutGroupInput> | Prisma.SteamAccountCreateWithoutGroupInput[] | Prisma.SteamAccountUncheckedCreateWithoutGroupInput[];
    connectOrCreate?: Prisma.SteamAccountCreateOrConnectWithoutGroupInput | Prisma.SteamAccountCreateOrConnectWithoutGroupInput[];
    createMany?: Prisma.SteamAccountCreateManyGroupInputEnvelope;
    connect?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
};
export type SteamAccountUpdateManyWithoutGroupNestedInput = {
    create?: Prisma.XOR<Prisma.SteamAccountCreateWithoutGroupInput, Prisma.SteamAccountUncheckedCreateWithoutGroupInput> | Prisma.SteamAccountCreateWithoutGroupInput[] | Prisma.SteamAccountUncheckedCreateWithoutGroupInput[];
    connectOrCreate?: Prisma.SteamAccountCreateOrConnectWithoutGroupInput | Prisma.SteamAccountCreateOrConnectWithoutGroupInput[];
    upsert?: Prisma.SteamAccountUpsertWithWhereUniqueWithoutGroupInput | Prisma.SteamAccountUpsertWithWhereUniqueWithoutGroupInput[];
    createMany?: Prisma.SteamAccountCreateManyGroupInputEnvelope;
    set?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    disconnect?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    delete?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    connect?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    update?: Prisma.SteamAccountUpdateWithWhereUniqueWithoutGroupInput | Prisma.SteamAccountUpdateWithWhereUniqueWithoutGroupInput[];
    updateMany?: Prisma.SteamAccountUpdateManyWithWhereWithoutGroupInput | Prisma.SteamAccountUpdateManyWithWhereWithoutGroupInput[];
    deleteMany?: Prisma.SteamAccountScalarWhereInput | Prisma.SteamAccountScalarWhereInput[];
};
export type SteamAccountUncheckedUpdateManyWithoutGroupNestedInput = {
    create?: Prisma.XOR<Prisma.SteamAccountCreateWithoutGroupInput, Prisma.SteamAccountUncheckedCreateWithoutGroupInput> | Prisma.SteamAccountCreateWithoutGroupInput[] | Prisma.SteamAccountUncheckedCreateWithoutGroupInput[];
    connectOrCreate?: Prisma.SteamAccountCreateOrConnectWithoutGroupInput | Prisma.SteamAccountCreateOrConnectWithoutGroupInput[];
    upsert?: Prisma.SteamAccountUpsertWithWhereUniqueWithoutGroupInput | Prisma.SteamAccountUpsertWithWhereUniqueWithoutGroupInput[];
    createMany?: Prisma.SteamAccountCreateManyGroupInputEnvelope;
    set?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    disconnect?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    delete?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    connect?: Prisma.SteamAccountWhereUniqueInput | Prisma.SteamAccountWhereUniqueInput[];
    update?: Prisma.SteamAccountUpdateWithWhereUniqueWithoutGroupInput | Prisma.SteamAccountUpdateWithWhereUniqueWithoutGroupInput[];
    updateMany?: Prisma.SteamAccountUpdateManyWithWhereWithoutGroupInput | Prisma.SteamAccountUpdateManyWithWhereWithoutGroupInput[];
    deleteMany?: Prisma.SteamAccountScalarWhereInput | Prisma.SteamAccountScalarWhereInput[];
};
export type SteamAccountCreateWithoutUserInput = {
    steamId: string;
    nameAlias: string;
    addedAt?: Date | string;
    group: Prisma.AccountGroupCreateNestedOneWithoutSteamAccountsInput;
};
export type SteamAccountUncheckedCreateWithoutUserInput = {
    id?: number;
    steamId: string;
    nameAlias: string;
    groupId: number;
    addedAt?: Date | string;
};
export type SteamAccountCreateOrConnectWithoutUserInput = {
    where: Prisma.SteamAccountWhereUniqueInput;
    create: Prisma.XOR<Prisma.SteamAccountCreateWithoutUserInput, Prisma.SteamAccountUncheckedCreateWithoutUserInput>;
};
export type SteamAccountCreateManyUserInputEnvelope = {
    data: Prisma.SteamAccountCreateManyUserInput | Prisma.SteamAccountCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type SteamAccountUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.SteamAccountWhereUniqueInput;
    update: Prisma.XOR<Prisma.SteamAccountUpdateWithoutUserInput, Prisma.SteamAccountUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.SteamAccountCreateWithoutUserInput, Prisma.SteamAccountUncheckedCreateWithoutUserInput>;
};
export type SteamAccountUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.SteamAccountWhereUniqueInput;
    data: Prisma.XOR<Prisma.SteamAccountUpdateWithoutUserInput, Prisma.SteamAccountUncheckedUpdateWithoutUserInput>;
};
export type SteamAccountUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.SteamAccountScalarWhereInput;
    data: Prisma.XOR<Prisma.SteamAccountUpdateManyMutationInput, Prisma.SteamAccountUncheckedUpdateManyWithoutUserInput>;
};
export type SteamAccountScalarWhereInput = {
    AND?: Prisma.SteamAccountScalarWhereInput | Prisma.SteamAccountScalarWhereInput[];
    OR?: Prisma.SteamAccountScalarWhereInput[];
    NOT?: Prisma.SteamAccountScalarWhereInput | Prisma.SteamAccountScalarWhereInput[];
    id?: Prisma.IntFilter<"SteamAccount"> | number;
    steamId?: Prisma.StringFilter<"SteamAccount"> | string;
    nameAlias?: Prisma.StringFilter<"SteamAccount"> | string;
    userId?: Prisma.IntFilter<"SteamAccount"> | number;
    groupId?: Prisma.IntFilter<"SteamAccount"> | number;
    addedAt?: Prisma.DateTimeFilter<"SteamAccount"> | Date | string;
};
export type SteamAccountCreateWithoutGroupInput = {
    steamId: string;
    nameAlias: string;
    addedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutSteamAccountsInput;
};
export type SteamAccountUncheckedCreateWithoutGroupInput = {
    id?: number;
    steamId: string;
    nameAlias: string;
    userId: number;
    addedAt?: Date | string;
};
export type SteamAccountCreateOrConnectWithoutGroupInput = {
    where: Prisma.SteamAccountWhereUniqueInput;
    create: Prisma.XOR<Prisma.SteamAccountCreateWithoutGroupInput, Prisma.SteamAccountUncheckedCreateWithoutGroupInput>;
};
export type SteamAccountCreateManyGroupInputEnvelope = {
    data: Prisma.SteamAccountCreateManyGroupInput | Prisma.SteamAccountCreateManyGroupInput[];
    skipDuplicates?: boolean;
};
export type SteamAccountUpsertWithWhereUniqueWithoutGroupInput = {
    where: Prisma.SteamAccountWhereUniqueInput;
    update: Prisma.XOR<Prisma.SteamAccountUpdateWithoutGroupInput, Prisma.SteamAccountUncheckedUpdateWithoutGroupInput>;
    create: Prisma.XOR<Prisma.SteamAccountCreateWithoutGroupInput, Prisma.SteamAccountUncheckedCreateWithoutGroupInput>;
};
export type SteamAccountUpdateWithWhereUniqueWithoutGroupInput = {
    where: Prisma.SteamAccountWhereUniqueInput;
    data: Prisma.XOR<Prisma.SteamAccountUpdateWithoutGroupInput, Prisma.SteamAccountUncheckedUpdateWithoutGroupInput>;
};
export type SteamAccountUpdateManyWithWhereWithoutGroupInput = {
    where: Prisma.SteamAccountScalarWhereInput;
    data: Prisma.XOR<Prisma.SteamAccountUpdateManyMutationInput, Prisma.SteamAccountUncheckedUpdateManyWithoutGroupInput>;
};
export type SteamAccountCreateManyUserInput = {
    id?: number;
    steamId: string;
    nameAlias: string;
    groupId: number;
    addedAt?: Date | string;
};
export type SteamAccountUpdateWithoutUserInput = {
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    nameAlias?: Prisma.StringFieldUpdateOperationsInput | string;
    addedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    group?: Prisma.AccountGroupUpdateOneRequiredWithoutSteamAccountsNestedInput;
};
export type SteamAccountUncheckedUpdateWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    nameAlias?: Prisma.StringFieldUpdateOperationsInput | string;
    groupId?: Prisma.IntFieldUpdateOperationsInput | number;
    addedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamAccountUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    nameAlias?: Prisma.StringFieldUpdateOperationsInput | string;
    groupId?: Prisma.IntFieldUpdateOperationsInput | number;
    addedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamAccountCreateManyGroupInput = {
    id?: number;
    steamId: string;
    nameAlias: string;
    userId: number;
    addedAt?: Date | string;
};
export type SteamAccountUpdateWithoutGroupInput = {
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    nameAlias?: Prisma.StringFieldUpdateOperationsInput | string;
    addedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutSteamAccountsNestedInput;
};
export type SteamAccountUncheckedUpdateWithoutGroupInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    nameAlias?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    addedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamAccountUncheckedUpdateManyWithoutGroupInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    nameAlias?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    addedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamAccountSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    steamId?: boolean;
    nameAlias?: boolean;
    userId?: boolean;
    groupId?: boolean;
    addedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    group?: boolean | Prisma.AccountGroupDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["steamAccount"]>;
export type SteamAccountSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    steamId?: boolean;
    nameAlias?: boolean;
    userId?: boolean;
    groupId?: boolean;
    addedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    group?: boolean | Prisma.AccountGroupDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["steamAccount"]>;
export type SteamAccountSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    steamId?: boolean;
    nameAlias?: boolean;
    userId?: boolean;
    groupId?: boolean;
    addedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    group?: boolean | Prisma.AccountGroupDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["steamAccount"]>;
export type SteamAccountSelectScalar = {
    id?: boolean;
    steamId?: boolean;
    nameAlias?: boolean;
    userId?: boolean;
    groupId?: boolean;
    addedAt?: boolean;
};
export type SteamAccountOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "steamId" | "nameAlias" | "userId" | "groupId" | "addedAt", ExtArgs["result"]["steamAccount"]>;
export type SteamAccountInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    group?: boolean | Prisma.AccountGroupDefaultArgs<ExtArgs>;
};
export type SteamAccountIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    group?: boolean | Prisma.AccountGroupDefaultArgs<ExtArgs>;
};
export type SteamAccountIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    group?: boolean | Prisma.AccountGroupDefaultArgs<ExtArgs>;
};
export type $SteamAccountPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SteamAccount";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        group: Prisma.$AccountGroupPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        steamId: string;
        nameAlias: string;
        userId: number;
        groupId: number;
        addedAt: Date;
    }, ExtArgs["result"]["steamAccount"]>;
    composites: {};
};
export type SteamAccountGetPayload<S extends boolean | null | undefined | SteamAccountDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SteamAccountPayload, S>;
export type SteamAccountCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SteamAccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SteamAccountCountAggregateInputType | true;
};
export interface SteamAccountDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SteamAccount'];
        meta: {
            name: 'SteamAccount';
        };
    };
    findUnique<T extends SteamAccountFindUniqueArgs>(args: Prisma.SelectSubset<T, SteamAccountFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SteamAccountClient<runtime.Types.Result.GetResult<Prisma.$SteamAccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SteamAccountFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SteamAccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SteamAccountClient<runtime.Types.Result.GetResult<Prisma.$SteamAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SteamAccountFindFirstArgs>(args?: Prisma.SelectSubset<T, SteamAccountFindFirstArgs<ExtArgs>>): Prisma.Prisma__SteamAccountClient<runtime.Types.Result.GetResult<Prisma.$SteamAccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SteamAccountFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SteamAccountFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SteamAccountClient<runtime.Types.Result.GetResult<Prisma.$SteamAccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SteamAccountFindManyArgs>(args?: Prisma.SelectSubset<T, SteamAccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SteamAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SteamAccountCreateArgs>(args: Prisma.SelectSubset<T, SteamAccountCreateArgs<ExtArgs>>): Prisma.Prisma__SteamAccountClient<runtime.Types.Result.GetResult<Prisma.$SteamAccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SteamAccountCreateManyArgs>(args?: Prisma.SelectSubset<T, SteamAccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SteamAccountCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SteamAccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SteamAccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SteamAccountDeleteArgs>(args: Prisma.SelectSubset<T, SteamAccountDeleteArgs<ExtArgs>>): Prisma.Prisma__SteamAccountClient<runtime.Types.Result.GetResult<Prisma.$SteamAccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SteamAccountUpdateArgs>(args: Prisma.SelectSubset<T, SteamAccountUpdateArgs<ExtArgs>>): Prisma.Prisma__SteamAccountClient<runtime.Types.Result.GetResult<Prisma.$SteamAccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SteamAccountDeleteManyArgs>(args?: Prisma.SelectSubset<T, SteamAccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SteamAccountUpdateManyArgs>(args: Prisma.SelectSubset<T, SteamAccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SteamAccountUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SteamAccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SteamAccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SteamAccountUpsertArgs>(args: Prisma.SelectSubset<T, SteamAccountUpsertArgs<ExtArgs>>): Prisma.Prisma__SteamAccountClient<runtime.Types.Result.GetResult<Prisma.$SteamAccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SteamAccountCountArgs>(args?: Prisma.Subset<T, SteamAccountCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SteamAccountCountAggregateOutputType> : number>;
    aggregate<T extends SteamAccountAggregateArgs>(args: Prisma.Subset<T, SteamAccountAggregateArgs>): Prisma.PrismaPromise<GetSteamAccountAggregateType<T>>;
    groupBy<T extends SteamAccountGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SteamAccountGroupByArgs['orderBy'];
    } : {
        orderBy?: SteamAccountGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SteamAccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSteamAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SteamAccountFieldRefs;
}
export interface Prisma__SteamAccountClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    group<T extends Prisma.AccountGroupDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AccountGroupDefaultArgs<ExtArgs>>): Prisma.Prisma__AccountGroupClient<runtime.Types.Result.GetResult<Prisma.$AccountGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SteamAccountFieldRefs {
    readonly id: Prisma.FieldRef<"SteamAccount", 'Int'>;
    readonly steamId: Prisma.FieldRef<"SteamAccount", 'String'>;
    readonly nameAlias: Prisma.FieldRef<"SteamAccount", 'String'>;
    readonly userId: Prisma.FieldRef<"SteamAccount", 'Int'>;
    readonly groupId: Prisma.FieldRef<"SteamAccount", 'Int'>;
    readonly addedAt: Prisma.FieldRef<"SteamAccount", 'DateTime'>;
}
export type SteamAccountFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SteamAccountSelect<ExtArgs> | null;
    omit?: Prisma.SteamAccountOmit<ExtArgs> | null;
    include?: Prisma.SteamAccountInclude<ExtArgs> | null;
    where: Prisma.SteamAccountWhereUniqueInput;
};
export type SteamAccountFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SteamAccountSelect<ExtArgs> | null;
    omit?: Prisma.SteamAccountOmit<ExtArgs> | null;
    include?: Prisma.SteamAccountInclude<ExtArgs> | null;
    where: Prisma.SteamAccountWhereUniqueInput;
};
export type SteamAccountFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SteamAccountFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SteamAccountFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SteamAccountCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SteamAccountSelect<ExtArgs> | null;
    omit?: Prisma.SteamAccountOmit<ExtArgs> | null;
    include?: Prisma.SteamAccountInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SteamAccountCreateInput, Prisma.SteamAccountUncheckedCreateInput>;
};
export type SteamAccountCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SteamAccountCreateManyInput | Prisma.SteamAccountCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SteamAccountCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SteamAccountSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SteamAccountOmit<ExtArgs> | null;
    data: Prisma.SteamAccountCreateManyInput | Prisma.SteamAccountCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SteamAccountIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SteamAccountUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SteamAccountSelect<ExtArgs> | null;
    omit?: Prisma.SteamAccountOmit<ExtArgs> | null;
    include?: Prisma.SteamAccountInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SteamAccountUpdateInput, Prisma.SteamAccountUncheckedUpdateInput>;
    where: Prisma.SteamAccountWhereUniqueInput;
};
export type SteamAccountUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SteamAccountUpdateManyMutationInput, Prisma.SteamAccountUncheckedUpdateManyInput>;
    where?: Prisma.SteamAccountWhereInput;
    limit?: number;
};
export type SteamAccountUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SteamAccountSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SteamAccountOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SteamAccountUpdateManyMutationInput, Prisma.SteamAccountUncheckedUpdateManyInput>;
    where?: Prisma.SteamAccountWhereInput;
    limit?: number;
    include?: Prisma.SteamAccountIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SteamAccountUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SteamAccountSelect<ExtArgs> | null;
    omit?: Prisma.SteamAccountOmit<ExtArgs> | null;
    include?: Prisma.SteamAccountInclude<ExtArgs> | null;
    where: Prisma.SteamAccountWhereUniqueInput;
    create: Prisma.XOR<Prisma.SteamAccountCreateInput, Prisma.SteamAccountUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SteamAccountUpdateInput, Prisma.SteamAccountUncheckedUpdateInput>;
};
export type SteamAccountDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SteamAccountSelect<ExtArgs> | null;
    omit?: Prisma.SteamAccountOmit<ExtArgs> | null;
    include?: Prisma.SteamAccountInclude<ExtArgs> | null;
    where: Prisma.SteamAccountWhereUniqueInput;
};
export type SteamAccountDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SteamAccountWhereInput;
    limit?: number;
};
export type SteamAccountDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SteamAccountSelect<ExtArgs> | null;
    omit?: Prisma.SteamAccountOmit<ExtArgs> | null;
    include?: Prisma.SteamAccountInclude<ExtArgs> | null;
};

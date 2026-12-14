import { createParamDecorator, ExecutionContext } from "@nestjs/common";

export interface AuthenticatedUser {
    userId: number;
    email: string;
    sessionId: string;
}

// export const CurrentUser = createParamDecorator(
//     (data: 'userId' | 'email' | undefined, ctx: ExecutionContext) => {
//         const request = ctx.switchToHttp().getRequest();
//         const user = request.user;

//         return data ? user?.[data] : user;
//     }
// )

export const CurrentUser = createParamDecorator(
    (data: keyof AuthenticatedUser | undefined, ctx: ExecutionContext) => {
        const request = ctx.switchToHttp().getRequest();
        const user = request.user as AuthenticatedUser;

        return data ? user?.[data] : user;
    }
);
export interface AuthenticatedUser {
    userId: number;
    email: string;
    sessionId: string;
}
export declare const CurrentUser: (...dataOrPipes: (import("@nestjs/common", { with: { "resolution-mode": "import" } }).PipeTransform<any, any> | keyof AuthenticatedUser | import("@nestjs/common", { with: { "resolution-mode": "import" } }).ParameterDecoratorOptions | import("@nestjs/common", { with: { "resolution-mode": "import" } }).Type<import("@nestjs/common", { with: { "resolution-mode": "import" } }).PipeTransform<any, any>> | undefined)[]) => ParameterDecorator;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const swagger_1 = require("@nestjs/swagger");
const nestjs_api_reference_1 = require("@scalar/nestjs-api-reference");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const common_1 = require("@nestjs/common");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true
    }));
    app.use((0, cookie_parser_1.default)());
    app.enableCors({
        origin: [
            'http://localhost:3000',
            'http://localhost:5173'
        ],
        credentials: true
    });
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Steam Hub API')
        .setDescription('API documentation for Steam Hub')
        .setVersion('1.0')
        .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: "User authorization token"
    }, 'jwt')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    app.use('/api/docs', (0, nestjs_api_reference_1.apiReference)({
        content: document,
        theme: 'purple',
        customFetch: (input, init) => {
            return fetch(input, {
                ...init,
                credentials: 'include'
            });
        }
    }));
    await app.listen(3000, '0.0.0.0');
}
bootstrap();
//# sourceMappingURL=main.js.map
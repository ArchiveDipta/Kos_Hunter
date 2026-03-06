"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const path_1 = require("path");
const app_module_1 = require("./app.module");
const fs = require("fs");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({ origin: '*', methods: 'GET,POST,PUT,DELETE,OPTIONS', allowedHeaders: 'Content-Type,Authorization' });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: false,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
        errorHttpStatusCode: 422,
    }));
    const uploadsDir = (0, path_1.join)(process.cwd(), 'uploads');
    if (!fs.existsSync(uploadsDir))
        fs.mkdirSync(uploadsDir, { recursive: true });
    if (!fs.existsSync((0, path_1.join)(uploadsDir, 'kos')))
        fs.mkdirSync((0, path_1.join)(uploadsDir, 'kos'), { recursive: true });
    app.useStaticAssets(uploadsDir, { prefix: '/uploads' });
    const PORT = process.env.PORT || 3000;
    await app.listen(PORT);
    console.log('=========================================');
    console.log(`🚀 Kos Hunter API (NestJS) → port ${PORT}`);
    console.log(`🌐 http://localhost:${PORT}`);
    console.log('=========================================');
}
bootstrap();
//# sourceMappingURL=main.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    port: parseInt(process.env.PORT || '3000', 10),
    database: {
        uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/comment-management',
    },
    jwt: {
        secret: process.env.JWT_SECRET || 'fallback-secret-key',
    },
    api: {
        prefix: process.env.API_PREFIX || 'api',
    },
    swagger: {
        title: process.env.SWAGGER_TITLE || 'Comment Management API',
        description: process.env.SWAGGER_DESCRIPTION || 'A comprehensive comment management system API',
        version: process.env.SWAGGER_VERSION || '1.0.0',
    },
});
//# sourceMappingURL=configuration.js.map
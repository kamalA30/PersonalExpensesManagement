"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const common_1 = require("@nestjs/common");
const jwt = require("jsonwebtoken");
const SECRET = process.env.SECRET || 'SECRET';
exports.User = (0, common_1.createParamDecorator)((data, ctx) => {
    const req = ctx.switchToHttp().getRequest();
    if (req.user) {
        return data ? req.user[data] : req.user;
    }
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        console.warn("Authorization header is missing.");
        return null;
    }
    const tokenParts = authHeader.split(' ');
    if (tokenParts.length !== 2 || tokenParts[0] !== 'Bearer') {
        console.warn("Invalid token format.");
        return null;
    }
    const token = tokenParts[1];
    try {
        const decoded = jwt.verify(token, SECRET);
        if (!decoded[data]) {
            console.error(`Token does not contain ${data}`);
            return null;
        }
        return decoded[data];
    }
    catch (err) {
        console.error("JWT Verification Error:", err.message);
        return null;
    }
});
//# sourceMappingURL=Expenses.decorator.js.map
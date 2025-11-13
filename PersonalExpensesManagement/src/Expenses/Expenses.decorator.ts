import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

const SECRET = process.env.SECRET || 'SECRET'; 
export const User = createParamDecorator((data: any, ctx: ExecutionContext) => {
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
        const decoded: any = jwt.verify(token, SECRET);
        
        if (!decoded[data]) {
            console.error(`Token does not contain ${data}`);
            return null;
        }

        return decoded[data];
    } catch (err) {
        console.error("JWT Verification Error:", err.message);
        return null;
    }
});

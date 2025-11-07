import { NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';
export declare class ValidateHeaderMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: (error?: any) => void): void | Response<any, Record<string, any>>;
}

import { Request, Response } from "express";

export const method = 'get';

export const handler = (req: Request, res: Response) => {
    res.json({
        status: 'Running',
        timestamp: new Date().toISOString()
    });
};
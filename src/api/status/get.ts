import { Request, Response } from "express";

export const method = 'get';

export const handler = (req: Request, res: Response) => {
    res.status(200).json({
        status: 'Running',
        timestamp: new Date().toISOString()
    });
};
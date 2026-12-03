import { Request, Response } from "express";
import { listMovies } from "../../repositories/moviesRepository";
import * as z from "zod";

const ListParams = z.object({
    page: z.coerce.number().optional().default(0)
}).strict();

export const method = 'get';

export const handler = async (req: Request, res: Response) => {
    const queryParams = ListParams.safeParse(req.query);

    if (!queryParams.success) {
        return res.status(400).json({
            message: 'bad request params provided',
            error: queryParams.error.issues
        })
    }

    const page = queryParams.data.page;

    try {
        const movies = await listMovies(page);

        return res.status(200).json({
            data: movies
        })
    } catch (error: unknown) {
        const err = error as Error;
        return res.status(500).json({
            message: 'Unexpected error',
            error: err.message
        });
    }
}
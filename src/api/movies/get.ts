import { Request, Response } from "express";
import { listMovies } from "../../repositories/movies";
import * as z from "zod";

const ListParams = z.object({
    page: z.coerce.number().optional().default(0)
});

export const method = 'get';

export const handler = async (req: Request, res: Response) => {
    let params = ListParams.safeParse(req.params);

    if(!params.success) {
        return res.status(400).json({
            message: 'bad request params provided',
            error: params.error.issues
        })
    }

    const page = params.data.page;

    try {
        const movies = await listMovies(page);

        console.log(movies);

        return res.status(200).json({
            data: movies
        })
    } catch (error: unknown) {
        const err = error as Error
        return res.status(500).json({
            message: 'Unexpected error',
            error: err.message
        });
    }
}
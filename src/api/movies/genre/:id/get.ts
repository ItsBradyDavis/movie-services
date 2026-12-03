import { Request, Response } from "express";
import { getMoviesByGenre } from "../../../../repositories/moviesRepository";
import * as z from "zod";

const QueryParams = z.object({
    page: z.coerce.number().optional().default(0)
}).strict();

/**
 * Gets movies by genre ID supplied in the request
 * @param req 
 * @param res 
 * @returns 
 */
export const handler = async (req: Request, res: Response) => {
    const genreParam = z.coerce.number().safeParse(req.params.id);

    if(!genreParam.success) {
        return res.status(400).json({
            message: 'bad request params provided',
            error: genreParam.error.issues
        });
    }
    
    const queryParams = QueryParams.safeParse(req.query);

    if (!queryParams.success) {
        return res.status(400).json({
            message: 'bad request params provided',
            error: queryParams.error.issues
        });
    }

    const page = queryParams.data.page;
    const genre = genreParam.data;

    try {
        const movies = await getMoviesByGenre(genre, page);

        if(!movies.length) {
            return res.status(404).json({
                message: `No movies found with genre id ${genre} on page ${page}`
            });
        }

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
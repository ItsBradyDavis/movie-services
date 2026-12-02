import { Request, Response } from "express";
import { getMovieByMovieID } from "../../../repositories/moviesRepository";
import { getAverageRatingForMovieId } from "../../../repositories/ratingsRepository";
import * as z from "zod";

/**
 * Gets a movie by its ID
 * @param req Request with movie ID id
 * @param res 
 * @returns Matching movie from the database, throws a relevant error otherwise
 */
export const handler = async(req: Request, res: Response) => {
    const id = z.coerce.number().safeParse(req.params.id);

    if(!id.success) {
        return res.status(400).json({
            message: 'Bad ID param provided',
            error: id.error.issues
        });
    }

    const movieId = id.data;

    try {
        const movie = await getMovieByMovieID(movieId);

        if(!movie) {
            return res.status(404).json({
                message: `Movie with movieId ${movieId} not found`,
            });
        }

        const averageRating = await getAverageRatingForMovieId(movieId);

        return res.status(200).json({
            data: {
                ...movie,
                averageRating
            }
        });
    } catch (error: unknown) {
        const err = error as Error;
        return res.status(500).json({
            message: 'Unexpected error',
            error: err.message
        })
    }
}
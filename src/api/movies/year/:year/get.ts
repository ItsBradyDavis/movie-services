import { Request, Response } from "express";
import { getMoviesByYear } from "../../../../repositories/moviesRepository";
import * as z from "zod";

const reservedOrders = ['ASC', 'DESC'] as const
const QueryParams = z.object({
    page: z.coerce.number().optional().default(0),
    sortOrder: z.enum(reservedOrders).optional().default(reservedOrders[1])
}).strict();

export const method = 'get';

export const handler = async (req: Request, res: Response) => {
    const yearParam = z.coerce.number().safeParse(req.params.year);

    if (!yearParam.success) {
        console.log('year bad')
        return res.status(400).json({
            message: 'bad year param provided',
            error: yearParam.error.issues
        })
    }

    const queryParams = QueryParams.safeParse(req.query);

    if (!queryParams.success) {
        console.log('qp bad');
        return res.status(400).json({
            message: 'bad request params provided',
            error: queryParams.error.issues
        })
    }

    const page = queryParams.data.page;
    const order = queryParams.data.sortOrder;
    const year = yearParam.data;

    try {
        const movies = await getMoviesByYear(year, page, order);

        if(!movies.length) {
            return res.status(404).json({
                message: `No movies found for year ${year}, page ${page} `,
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
import { afterAll, beforeAll, describe, expect, test, jest, beforeEach } from '@jest/globals';
import { Express } from 'express';
import { shutDown, startServer } from '../../../../../src/server';
import request from 'supertest';
import { getMoviesByGenre } from '../../../../../src/repositories/moviesRepository';
import Chance from 'chance';

describe('/movies/genre/:id GET', () => {
    let app: Express,
    expectedGenre: number,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expectedMovies: any[];

    const chance = new Chance();

    beforeAll(async () => {
        app = await startServer();
    });

    afterAll(async () => {
        await shutDown();
    });

    beforeEach(() => {
        expectedMovies = chance.n(() => ({
            [chance.word()]: chance.string(),
        }), chance.d6());

        expectedGenre = chance.d20();

        jest.resetAllMocks();

        (getMoviesByGenre as jest.Mock<typeof getMoviesByGenre>).mockResolvedValue(expectedMovies);
    });

    test('should fail if bad genre param is passed', async () => {
        const response = await request(app).get(`/movies/genre/${chance.word()}`);

        expect(response.status).toBe(400);
    });

    test('should fail if a bad page query param is passed', async () => {
        const response = await request(app).get(`/movies/genre/${expectedGenre}?page=${chance.word()}`);

        expect(response.status).toBe(400);
    });

    test('should return a 404 if no movies are found', async () => {
        (getMoviesByGenre as jest.Mock<typeof getMoviesByGenre>).mockResolvedValue([]);

        const response = await request(app).get(`/movies/genre/${expectedGenre}?page=${chance.d6()}`);

        expect(response.status).toBe(404);
    });

    test('should return a 500 error status if an unexpected issue occurs', async() => {
        (getMoviesByGenre as jest.Mock<typeof getMoviesByGenre>).mockRejectedValue(chance.word());

        const response = await request(app).get(`/movies/genre/${expectedGenre}?page=${chance.d6()}`);

        expect(response.status).toBe(500);
    });

    test('should return movies successfully', async () => {
        const response = await request(app).get(`/movies/genre/${expectedGenre}?page=${chance.d6()}`);

        expect(response.status).toBe(200);
    
        expect(response.body.data).toStrictEqual(expectedMovies);
    })
});
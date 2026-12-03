import { afterAll, beforeAll, describe, expect, test, jest, beforeEach } from '@jest/globals';
import { Express } from 'express';
import { shutDown, startServer } from '../../../../../src/server';
import request from 'supertest';
import { getMoviesByYear } from '../../../../../src/repositories/moviesRepository';
import Chance from 'chance';

describe('/movies/year/:year GET', () => {
    let app: Express,
    expectedYear: number,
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

        expectedYear = chance.natural({
            min: 1970,
            max: 2026
        });

        jest.resetAllMocks();

        (getMoviesByYear as jest.Mock<typeof getMoviesByYear>).mockResolvedValue(expectedMovies);
    });

    test('should fail if bad year param is passed', async () => {
        const response = await request(app).get(`/movies/year/${chance.word()}`);

        expect(response.status).toBe(400);
    });

    test('should fail if a bad page query param is passed', async () => {
        const response = await request(app).get(`/movies/year/${expectedYear}?page=${chance.word()}`);

        expect(response.status).toBe(400);
    });

    test('should return a 404 if no movies are found', async () => {
        (getMoviesByYear as jest.Mock<typeof getMoviesByYear>).mockResolvedValue([]);

        const response = await request(app).get(`/movies/year/${expectedYear}?page=${chance.d6()}`);

        expect(response.status).toBe(404);
    });

    test('should return a 500 error status if an unexpected issue occurs', async() => {
        (getMoviesByYear as jest.Mock<typeof getMoviesByYear>).mockRejectedValue(chance.word());

        const response = await request(app).get(`/movies/year/${expectedYear}?page=${chance.d6()}`);

        expect(response.status).toBe(500);
    });

    test('should return movies successfully', async () => {
        const response = await request(app).get(`/movies/year/${expectedYear}?page=${chance.d6()}&sortOrder=${'ASC'}`);

        expect(response.status).toBe(200);
    
        expect(response.body.data).toStrictEqual(expectedMovies);
    })
});
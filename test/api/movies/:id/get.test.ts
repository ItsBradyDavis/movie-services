import { afterAll, beforeAll, describe, expect, test, jest, beforeEach } from '@jest/globals';
import { Express } from 'express';
import { shutDown, startServer } from '../../../../src/server';
import request from 'supertest';
import { getMovieByMovieID } from '../../../../src/repositories/moviesRepository';
import Chance from 'chance';

describe('/movies/:id GET', () => {
    let app: Express,
        chance = new Chance(),
        expectedMovie: any;

    beforeAll(async() => {
        app = await startServer();
    });

    afterAll(() => {
        shutDown();
    });

    beforeEach(() => {
        expectedMovie = {
            [chance.word()]: chance.string()
        };

        jest.resetAllMocks();

        (getMovieByMovieID as jest.Mock<typeof getMovieByMovieID>).mockResolvedValue(expectedMovie);
    });

    test('should fail if the provided movieId is not a number', async () => {
        const response = await request(app).get(`/movies/${chance.word()}`);

        expect(response.status).toBe(400);
    });

    test('should return a 404 not found if the movie does not exist', async () => {
        (getMovieByMovieID as jest.Mock<typeof getMovieByMovieID>).mockResolvedValue(undefined);

        const response = await request(app).get(`/movies/${chance.natural()}`);

        expect(response.status).toBe(404);
    });

    test('should return a 500 if there is an error querying the database', async () => {
        (getMovieByMovieID as jest.Mock<typeof getMovieByMovieID>).mockRejectedValue(chance.word());

        const response = await request(app).get(`/movies/${chance.natural()}`);

        expect(response.status).toBe(500);
    });

    test('should return the data successfully', async () => {
        const response = await request(app).get(`/movies/${chance.natural()}`);

        expect(response.status).toBe(200);
        expect(response.body.data).toStrictEqual(expectedMovie);
    })
});
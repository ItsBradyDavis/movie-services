import { afterAll, beforeAll, describe, expect, test, jest, beforeEach } from '@jest/globals';
import { Express } from 'express';
import { shutDown, startServer } from '../../../src/server';
import request from 'supertest';
import { listMovies } from '../../../src/repositories/moviesRepository';
import Chance from 'chance';

describe('/movies GET', () => {
    let app: Express,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        expectedMovies: any[];

    const chance = new Chance();
    beforeAll(async () => {
        app = await startServer();
    });

    afterAll(async() => {
        await shutDown();
    });

    beforeEach(() => {
        expectedMovies = chance.n(() => ({
            [chance.word()]: chance.string()
        }), chance.d6());

        jest.resetAllMocks();
        
        (listMovies as jest.Mock<typeof listMovies>).mockResolvedValue(expectedMovies);
    });

    test('should fail if invalid params are passed', async () => {
        const response = await request(app).get('/movies?foo=bar');

        expect(response.status).toBe(400);
    });

    test('should fail if invalid page param is passed', async () => {
        const response = await request(app).get('/movies?page=bar');

        expect(response.status).toBe(400);
    });

    test('should fail if something goes wrong with the db lookup', async () => {
        (listMovies as jest.Mock<typeof listMovies>).mockRejectedValue({
            [chance.word()]: chance.string()
        });

        const response = await request(app).get('/movies?page=2');

        expect(response.status).toBe(500);
    });

    test('should return movies on successful lookup', async () => {
        const response = await request(app).get('/movies');

        expect(response.status).toBe(200);
        expect(response.body.data).toStrictEqual(expectedMovies);
    });
});
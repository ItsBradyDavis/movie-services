import {afterAll, beforeAll, describe, expect, test} from '@jest/globals';
import { Express } from 'express';
import { shutDown, startServer } from '../../../src/server';
import request from 'supertest';
import { jest } from '@jest/globals';

// jest.mock('../../../src/repositories/moviesRepository', () => ({
//     __esModule: true,
//     listMovies: jest.fn()
// }));

describe('GET status handler', () => {
    let app: Express;

    beforeAll(async () => {
        app = await startServer();
    });

    afterAll(async () => {
        await shutDown();
    })

    test('should return a successful status', async () => {
        const response = await request(app).get('/status');

        expect(response.status).toBe(200);
    });
});
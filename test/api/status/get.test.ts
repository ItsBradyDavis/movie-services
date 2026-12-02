import {beforeAll, describe, expect, test} from '@jest/globals';
import { Express } from 'express';
import { startServer } from '../../../src/app';
import request from 'supertest';

describe('GET status handler', () => {
    let app;

    beforeAll(() => {
        app = startServer();
    });

    test('should return a successful status', async () => {
        const response = await request(app).get('/status');

        expect(response.status).toBe(200);
    });
});
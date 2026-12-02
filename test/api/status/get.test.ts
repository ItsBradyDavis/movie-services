import {afterAll, beforeAll, describe, expect, test} from '@jest/globals';
import { Express } from 'express';
import { shutDown, startServer } from '../../../src/server';
import request from 'supertest';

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
import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import { Express } from 'express';
import { shutDown, startServer } from '../../../src/server';
import request from 'supertest';

describe('/movies GET', () => {
    test('should fail if invalid params are passed', () => {

    });

    test('should fail if invalid page param is passed', () => {

    });

    test('should fail if something goes wrong with the db lookup', () => {

    });

    test('should return movies on successful lookup', () => {

    });
});
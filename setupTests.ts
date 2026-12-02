import { jest } from "@jest/globals";
jest.mock('./src/repositories/moviesRepository', () => ({
    __esModule: true,
    listMovies: jest.fn()
}));
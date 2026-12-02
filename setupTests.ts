import { jest } from "@jest/globals";
import { getMovieByMovieID } from "./src/repositories/moviesRepository";
jest.mock('./src/repositories/moviesRepository', () => ({
    __esModule: true,
    listMovies: jest.fn(),
    getMovieByMovieID: jest.fn()
}));
import { jest } from "@jest/globals";

// Test setup so we don't have to worry about spinning up the DB for unit tests
jest.mock('./src/repositories/moviesRepository', () => ({
    __esModule: true,
    listMovies: jest.fn(),
    getMovieByMovieID: jest.fn(),
    getMoviesByYear: jest.fn(),
    getMoviesByGenre: jest.fn()
}));

jest.mock("./src/repositories/ratingsRepository", () => ({
    __esModule: true, 
    getAverageRatingForMovieId: jest.fn()
}));
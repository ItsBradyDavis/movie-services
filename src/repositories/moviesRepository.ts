import Database, {Database as DbType} from "better-sqlite3";
import path from "path";
const __dirname = import.meta.dirname;

let db: DbType;

const PAGE_LIMIT = 50

const init = () => {
    db = new Database(path.resolve(__dirname, 'movies.db'), {fileMustExist: true});
};

/**
* List is paginated: 50 movies per page, the page can be altered with the `page` query params
* Columns should include: imdb id, title, genres, release date, budget
* Budget is displayed in dollars
 */
export const listMovies = async (page = 0) => {
    if(!db) {
        init();
    };

    const statement = db.prepare(`SELECT imdbId, title, genres, releaseDate, FORMAT('$%.2f', budget) as budget FROM movies LIMIT ${PAGE_LIMIT} OFFSET ${page * PAGE_LIMIT}`);

    const movies = await statement.all();

    return movies;
};

/**
 * Returns relevant data of the movie indicated by its movieId
 * @param movieId numerical movieId of movie
 * @returns Movie,
 * Details should include: imdb id, title, description, release date, budget, runtime, average rating, genres, original language, production companies
 * Budget should be displayed in dollars
 */
export const getMovieByMovieID = async (movieId: number) => {
    if(!db) {
        init();
    };

    const statement = db.prepare(`SELECT imdbId, title, genres, releaseDate, FORMAT('$%.2f', budget) as budget, runtime, language, productionCompanies FROM movies WHERE movieId = ${movieId}`);

    const movie = await statement.get();

    return movie;
};

/**
* List is paginated: 50 movies per page, the page can be altered with the `page` query params
* List is sorted by date in chronological order
* Sort order can be descending (defaults to descending unless otherwise specified)
* Columns include: imdb id, title, genres, release date, budget
 * @param year 
 */
export const getMoviesByYear = async (year: number, page: number = 0, sortOrder: 'ASC' | 'DESC' = 'DESC') => {
    if(!db) {
        init();
    };

    const statement = db.prepare(`SELECT imdbId, title, genres, releaseDate, 
        FORMAT('$%.2f', budget) as budget 
        FROM movies 
        WHERE substr(releaseDate, 1, 4) = '${year}' 
        ORDER BY releaseDate ${sortOrder} LIMIT ${PAGE_LIMIT} OFFSET ${PAGE_LIMIT * page}`);

    const movies = await statement.all();

    return movies;
};

/**
 * * List is paginated: 50 movies per page, the page can be altered with the `page` query params
* Columns include: imdb id, title, genres, release date, budget
 * @param genre numeric id of the genre.
 * @param page 
 * @returns 
 */
export const getMoviesByGenre = async (genre: number, page: number = 0) => {
    if(!db) {
        init();
    }

    /**
     * If we want to change this to get by the genre name instead of ID, 
     * replace $.id with $.name & update the typing & zod stuff accordingly
     */
    const statement = db.prepare(`SELECT imdbId, title, genres, releaseDate, FORMAT('$%.2f', budget) as budget
        FROM movies
        WHERE EXISTS (
        SELECT 1
        FROM json_each(movies.genres)
        WHERE json_extract(json_each.value, '$.id') = ${genre}
        ) LIMIT ${PAGE_LIMIT} OFFSET ${PAGE_LIMIT * page}`);
        
    const movies = await statement.all();

    return movies;
}
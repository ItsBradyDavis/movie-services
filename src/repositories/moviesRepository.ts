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
}
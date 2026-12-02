import Database, {Database as DbType} from "better-sqlite3";
import path from "path";
const __dirname = import.meta.dirname;

let db: DbType;

const PAGE_LIMIT = 50

const init = () => {
    db = new Database(path.resolve(__dirname, 'ratings.db'), {fileMustExist: true});
};

interface AverageRating  {
    movieId: number,
    averageRating: number
}

export const getAverageRatingForMovieId = async (movieId: number) => {
    if(!db) {
        init();
    };

    const statement = db.prepare(`SELECT movieId, AVG(rating) as averageRating FROM ratings WHERE movieId = ${movieId}`);

    const item = statement.get();

    if(item) {
        return (item as AverageRating).averageRating;
    }
    
    return 0;
}
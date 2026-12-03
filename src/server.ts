import express, {Express} from 'express';
import {handler as statusHandler} from './api/status/get';
import {handler as moviesListHandler} from './api/movies/get';
import {handler as moviesByIdHandler} from './api/movies/:id/get';
import {handler as moviesByYearHandler} from './api/movies/year/:year/get';
import {handler as moviesByGenreHandler} from './api/movies/genre/:id/get';
import {Server} from 'http';

let app: Express, 
    server: Server;
export const startServer = () => {
    app = express();

    app.get('/status', statusHandler);
    app.get('/movies', moviesListHandler);
    app.get('/movies/:id', moviesByIdHandler)
    app.get('/movies/year/:year', moviesByYearHandler);
    app.get('/movies/genre/:id', moviesByGenreHandler)

    const PORT = process.env.PORT || 3000;
    server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    return app;
};

export const shutDown = async () => {
    if(server) {
        await server.close();
    }
};

//startServer();
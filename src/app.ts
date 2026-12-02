import express from 'express';
import {handler as statusHandler} from './api/status/get';

const app = express();

app.get('/status', statusHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
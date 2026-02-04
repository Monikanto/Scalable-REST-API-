import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import routes from './routes';
import errorController from './middleware/error.middleware';

dotenv.config();

const swaggerDocument = YAML.load('./src/docs/swagger.yaml');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req: Request, res: Response) => {
    res.send('Server is running');
});

// API Routes
app.use('/api/v1', routes);

// Global Error Handler
app.use(errorController);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

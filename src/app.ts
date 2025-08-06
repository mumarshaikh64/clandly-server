import express from 'express';
import routes from './routes';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './docs/swagger';
import session from 'express-session';
import { config } from 'dotenv';
import passport from 'passport';
import './auth/passport'
import swaggerJsdoc from 'swagger-jsdoc';
config();


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(
    session({
        secret: process.env.JWT_SECRET!,
        resave: false,
        saveUninitialized: true,
    })
);
app.use(passport.initialize());
app.use(passport.session());

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Clandly App API',
      version: '1.0.0',
      description: 'API documentation for Clandly authentication routes',
    },
    servers: [
      {
        url: 'http://localhost:3100/api/v1', // change to your deployed URL if needed
      },
    ],
  },
  apis: ['./src/routes/*.ts'], // adjust path if needed
};
const specs = swaggerJsdoc(options);
// Swagger setup
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Routes
app.use('/api/v1', routes);

export default app;

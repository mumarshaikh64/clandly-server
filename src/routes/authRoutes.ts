import express, { Router } from 'express';
import * as authController from '../auth/authController';
import passport from 'passport';



const AuthRoutes: Router = express.Router();



/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication endpoints
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 */

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login a user
 *     tags: [Auth]
 */

/**
 * @swagger
 * /auth/google:
 *   get:
 *     summary: Google login
 *     tags: [Auth]
 */

/**
 * @swagger
 * /auth/google/callback:
 *   get:
 *     summary: Google login callback
 *     tags: [Auth]
 */
AuthRoutes.post("/register", authController.register);
AuthRoutes.post("/login", authController.login);
AuthRoutes.get("/google", passport.authenticate('google', { scope: ['profile', 'email'] }));
AuthRoutes.get("/google/callback",passport.authenticate('google', { session: false }),authController.googleResponse);
export default AuthRoutes;

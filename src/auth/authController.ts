import { Request, Response } from "express";
import bcrypt from 'bcryptjs';
import User from "../models/User";
import { generateToken } from '../utils/jwt';
import passport from "passport";


const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;
        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({ email, password: hashed });
        const token = generateToken(user);
        res.status(200).json({
            code: 200,
            status: true,
            message: "User Create Success",
            data: {
                id: user?._id,
                token
            }
        });
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            code: 500,
            status: false,
            error,
        });
    }
}


const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || !user.password) {
            res.status(401).json({ error: 'Invalid credentials' });
        } else {
            const match = await bcrypt.compare(password, user.password);
            if (!match) {
                res.status(401).json({ error: 'Invalid credentials' });
            } else {
                const token = generateToken(user);
                res.status(200).json({
                    code: 200,
                    status: true,
                    message: "User Create Success",
                    data: {
                        id: user?._id,
                        token
                    }
                });
            }
        }
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            code: 500,
            status: false,
            error,
        });
    }

}


const googleResponse = async (req: Request, res: Response): Promise<void> => {
    const user = req.user as any;
    const token = generateToken(user);
    res.redirect(`http://localhost:3000/login-success?token=${token}`);
}


export {
    register,
    login,
    googleResponse
} 
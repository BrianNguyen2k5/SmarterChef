// authMiddleware.js
import jwt from 'jsonwebtoken';
import { isTokenRevoked } from '../services/authService.js';

const accessTokenSecret = process.env.JWT_SECRET || 'yourAccessSecret';

export const authenticate = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    if (isTokenRevoked(token)) return res.status(403).json({ message: 'Token revoked' });

    jwt.verify(token, accessTokenSecret, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

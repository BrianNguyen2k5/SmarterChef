import userModel from '../models/userModel.js';
import { hashPassword } from '../utils/hash.js';
import bcrypt from 'bcryptjs';
import { generateAccessToken, generateRefreshToken } from '../config/jwt.js';

let refreshTokenStore = [];
let tokenBlacklist = [];

const registerUser = async ({ username, email, password }) => {
    const existingUser = await userModel.findUserByEmailOrUsername(email);
    if (existingUser) throw new Error('Email đã tồn tại');

    const hashedPassword = await hashPassword(password);

    const user = await userModel.createUser({
        username,
        email,
        password: hashedPassword
    });

    return {
        MaND: user.MaND,
        TenND: user.TenND,
        Mail: user.Mail,
        LoaiND: user.LoaiND,
        Avatar: user.Avatar
    };
};

const loginUser = async (identifier, password) => {
    const user = await userModel.findUserByEmailOrUsername(identifier);
    if (!user) throw new Error('User không tồn tại');

    const isMatch = await bcrypt.compare(password, user.MatKhau);
    if (!isMatch) throw new Error('Sai mật khẩu');

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    refreshTokenStore.push({ token: refreshToken, userId: user.MaND });

    return {
        accessToken,
        refreshToken,
        user: {
            MaND: user.MaND,
            TenND: user.TenND,
            Mail: user.Mail,
            LoaiND: user.LoaiND,
            Avatar: user.Avatar,
        }
    };
};

const logoutUser = async (refreshToken) => {
    if (!refreshToken) throw new Error('Refresh token bắt buộc');
    const index = refreshTokenStore.findIndex(rt => rt.token === refreshToken);
    if (index === -1) throw new Error('Refresh token không hợp lệ');

    refreshTokenStore.splice(index, 1);
    tokenBlacklist.push(refreshToken);
    return true;
};

const isTokenRevoked = (token) => tokenBlacklist.includes(token);

export default {
    registerUser,
    loginUser,
    logoutUser,
    isTokenRevoked
};

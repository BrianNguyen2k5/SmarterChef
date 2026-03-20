import jwt from "jsonwebtoken";

const accessTokenSecret = process.env.JWT_SECRET || "yourAccessSecret";
const refreshTokenSecret = process.env.JWT_REFRESH_SECRET || "yourRefreshSecret";

export const generateAccessToken = (user) => {
    return jwt.sign(
        { id: user.MaND, role: user.LoaiND },
        accessTokenSecret,
        { expiresIn: "15m" } // access token hết hạn sau 15 phút
    );
};

export const generateRefreshToken = (user) => {
    return jwt.sign(
        { id: user.MaND },
        refreshTokenSecret,
        { expiresIn: "7d" } // refresh token sống 7 ngày
    );
};

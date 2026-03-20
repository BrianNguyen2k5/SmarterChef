import authService from "../services/authService.js";

// ===== Register =====
export const register = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ message: "Thiếu thông tin bắt buộc" });
        }

        const user = await authService.registerUser({ username, email, password });

        res.status(201).json({
            message: "Đăng ký thành công",
            user: {
                id: user.MaND,
                name: user.TenND,
                email: user.Mail,
                role: user.LoaiND,   // ✅ đúng field
                avatar: user.Avatar,
            },
        });
    } catch (err) {
        if (err.message === "Email đã tồn tại") {
            return res.status(400).json({ message: "Email đã tồn tại" });
        }
        next(err);
    }
};

// ===== Login =====
export const login = async (req, res) => {
    try {
        const { identifier, password } = req.body;
        if (!identifier || !password) {
            return res.status(400).json({ message: "Thiếu thông tin đăng nhập" });
        }

        const { accessToken, refreshToken, user } = await authService.loginUser(identifier, password);

        res.json({
            message: "Đăng nhập thành công",
            accessToken,
            refreshToken,
            user: {
                id: user.MaND,
                name: user.TenND,
                email: user.Mail,
                role: user.LoaiND,   // ✅ sửa từ MaLoaiND → LoaiND
                avatar: user.Avatar,
            },
        });
    } catch (err) {
        res.status(401).json({ message: err.message });
    }
};

// ===== Logout =====
export const logout = async (req, res) => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken)
            return res.status(400).json({ status: "error", message: "Refresh token bắt buộc" });

        await authService.logoutUser(refreshToken);

        res.json({ status: "success", message: "User logged out" });
    } catch (err) {
        res.status(400).json({ status: "error", message: err.message });
    }
};

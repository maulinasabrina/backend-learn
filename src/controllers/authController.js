import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { users } from "../models/userModel.js";
import { JWT_SECRET } from "../config/env.js";
import e from "express";


// Controller untuk login
export const login = async (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username);
    if (!user) return res.status(404).json({ message: "User not Found" });

    //await karena bcrypt compare bersifat asynchronous
    //await untuk menunggu proses pengecekan password selesai
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid Credentials" });

    //jwt sign untuk membuat token
    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: "1h" });

    res.json({ token });
};

//dari req ambil user dan kirim response
export const dashboard = (req, res) => {
    res.json({ message: `Welcome to the dashboard, ${req.user.username}` });
}

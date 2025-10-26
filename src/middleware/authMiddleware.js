import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";

export const authMiddleware = (req, res, next) => {
    //ambil token dari header authorization
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ message: "No token provided" });

    const token = header.split(" ")[1]; 
    //ambil token dari header
    //[1] untuk mengambil bagian token setelah "

    try {
        //decoded isinya data user dari token
        const decoded = jwt.verify(token, JWT_SECRET); //verifikasi token 
        
        //simpan data user di req
        req.user = decoded; 
        next(); //lanjut ke controller
    } catch (err) {
        res.status(403).json({ message: "Invalid token" });
    }
};
import { Request, Response } from "express";
import { db } from "../db/client";

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const result = await db.query("SELECT * FROM users WHERE email = $1", [email]);

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "User not found" });
    }

    const user = result.rows[0];

    if (password !== user.password_hash) {
      return res.status(401).json({ message: "Invalid password" });
    }

    if (user.must_change_password) {
      return res.json({ message: "FIRST_LOGIN", userId: user.id });
    }

    res.json({ message: "LOGIN_SUCCESS", userId: user.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login error" });
  }
};

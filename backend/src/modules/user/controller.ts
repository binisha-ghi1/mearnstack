import { Request, Response } from "express";
import { createUserService } from "./services";

export const createUser = async (req: Request, res: Response) => {
    const { name, email, password } = req.body;

    const userResponse = await createUserService(name, email, password);

    res.status(201).json({ userResponse });
};

export const updateUser = async () => {};
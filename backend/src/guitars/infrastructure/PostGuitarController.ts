import { CreateGuitar } from "../application/CreateGuitar";
import type { Request, Response } from "express";


export class PostGuitarController {
    constructor(private readonly createGuitar: CreateGuitar) { }

    run = async (req: Request, res: Response) => {
        const { id, year, condition } = req.body;
        await this.createGuitar.execute(id, year, condition);
        res.status(201).send();
    }
}




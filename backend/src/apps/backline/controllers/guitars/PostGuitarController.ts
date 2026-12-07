import { CreateGuitar } from "../../../../contexts/inventory/guitars/application/create/CreateGuitar";
import type { Request, Response } from "express";


export class PostGuitarController {
    constructor(private readonly createGuitar: CreateGuitar) { }

    run = async (req: Request, res: Response) => {
        try {
            const { id, year, condition } = req.body;
            await this.createGuitar.execute(id, year, condition);
            res.status(201).send();
        } catch (err) {
            res.status(400).json({ error: (err as Error).message })
        }
    }
}




import { type Request, type Response } from "express";
import { GetGuitars } from "../../../../contexts/inventory/guitars/application/search/GetGuitars";

export class GetGuitarsController {
    constructor(private readonly getGuitars: GetGuitars) { }

    run = async (req: Request, res: Response) => {
        try {
            const guitars = await this.getGuitars.execute();
            res.status(200).json(guitars.map(g => g.toPrimitives()))
        } catch (err) {
            res.status(400).json({ error: (err as Error).message });
        }
    }
}
import { Guitar } from "./Guitar";
import { GuitarNotFound } from "./GuitarNotFound";
import { GuitarRepository } from "./GuitarRepository";

export class GuitarFinder {
    constructor(readonly repository: GuitarRepository){}

    async find(id: number): Promise<Guitar> {
        const guitar = await this.repository.findById(id)

        if (!guitar) {
            throw new GuitarNotFound(id);
        }

        return guitar;
    }

}


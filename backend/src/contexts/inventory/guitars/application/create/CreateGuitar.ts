import type { GuitarPrimitives } from "../../domain/Guitar";
import { GuitarRepository } from "../../domain/GuitarRepository";
import { Guitar } from "../../domain/Guitar";


export class CreateGuitar {

    constructor(private readonly repository: GuitarRepository) { }

    async execute(id: number, year: number, condition: string): Promise<void> {
        const existingGuitar = await this.repository.findById(id)

        if (!existingGuitar) {
            const guitar = Guitar.create(id, year, condition)
            await this.repository.save(guitar)
        }
    }
}
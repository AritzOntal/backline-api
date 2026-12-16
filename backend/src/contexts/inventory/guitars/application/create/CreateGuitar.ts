import { GuitarRepository } from "../../domain/GuitarRepository";
import { Guitar } from "../../domain/Guitar";
import { GuitarFinder } from "../../domain/GuitarFinder"

export class CreateGuitar {

    constructor(private readonly repository: GuitarRepository) { }

    async execute(id: number, year: number, condition: string): Promise<void> {
        const guitarFinder = new GuitarFinder(this.repository);
        const existing = await guitarFinder.find(id)

        if (existing) {
            throw Error("La guitarra ya existe")
        }
        
        const guitar = Guitar.create(id, year, condition)
            await this.repository.save(guitar)
    }
}
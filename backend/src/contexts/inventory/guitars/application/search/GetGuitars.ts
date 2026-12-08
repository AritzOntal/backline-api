import { GuitarRepository } from "../../domain/GuitarRepository";


export class GetGuitars {
    constructor(readonly repository: GuitarRepository) { 
    }

    async execute() {
        const guitars = await this.repository.getAll();

        return guitars;
    }
}
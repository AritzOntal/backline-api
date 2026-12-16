import { GuitarRepository } from "../../domain/GuitarRepository";
import { Guitar } from "../../domain/Guitar";


export class InMemoryGuitarRepository implements GuitarRepository {
    //ARRAY VACIO DE GUITARRAS
    private guitars: Guitar[] = [
        Guitar.create(1, 1959, "good")
    ];

    async findById(id: number): Promise<Guitar | null> {
        const guitar = this.guitars.find(guitar => guitar.id === id)
        if (!guitar) {
            return null;
        }
        return guitar;
    }

    async save(newGuitar: Guitar): Promise<void> {
        this.guitars.push(newGuitar)
    }

    async getGuitars(): Promise<Guitar[]> {
        return this.guitars;
    }

    async getAll(): Promise<Guitar[]> {
        return this.guitars;
    }

}
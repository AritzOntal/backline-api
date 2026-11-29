import { Guitar } from "./Guitar"

export interface GuitarRepository {
    findById(id: number): Promise<Guitar>
    save(guitar: Guitar): Promise<void | null>
}
    
import { Guitar } from "./Guitar"

export interface GuitarRepository {
    findById(id: number): Promise<Guitar | null>
    save(guitar: Guitar): Promise<void>
    getAll(): Promise<Guitar[]>
}
    
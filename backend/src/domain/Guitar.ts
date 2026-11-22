import { guitarStatus } from "../types/guitar"

export class Guitar {
    private constructor (
        readonly id: number, year: number, status: guitarStatus
    ){}

}
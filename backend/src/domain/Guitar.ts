import { GuitarStatus } from "./GuitarStatus"
import { GuitarYear } from "./GuitarYear"

export class Guitar {
    constructor(
        readonly id: number,
        readonly year: GuitarYear,
        private status: GuitarStatus
    ) { }
}
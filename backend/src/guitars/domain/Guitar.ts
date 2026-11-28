import { GuitarCondition } from "./GuitarStatus"
import { GuitarYear } from "./GuitarYear"

export class Guitar {
    private constructor(
        readonly id: number,
        readonly year: GuitarYear,
        private status: GuitarCondition
    ) { }

    static create(id: number, year: number, condition: string) {
        const guitarYear = GuitarYear.create(year);
        const guitarCondition = GuitarCondition.create(condition)

        return new Guitar(id, guitarYear, guitarCondition)
    }
}  
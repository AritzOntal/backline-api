import { GuitarCondition } from "./GuitarCondition"
import { GuitarYear } from "./GuitarYear"

export type GuitarPrimitives = {
    id: number;
    year: number;
    condition: string;
};

export class Guitar {
    private constructor(
        readonly id: number,
        readonly year: GuitarYear,
        private condition: GuitarCondition
    ) { }

    static create(id: number, year: number, condition: string): Guitar {
        const guitarYear = GuitarYear.create(year);
        const guitarCondition = GuitarCondition.create(condition);

        return new Guitar(id, guitarYear, guitarCondition);
    }

    static fromPrimitives(id: number, year: number, condition: string): Guitar {
        const guitarYear = GuitarYear.create(year);
        const guitarCondition = GuitarCondition.create(condition);

        return new Guitar(id, guitarYear, guitarCondition);
    }

    toPrimitives(): GuitarPrimitives {
        return {
            id: this.id,
            year: this.year.value,
            condition: this.condition.value,
        }
    }
}  
export class GuitarYear {
    private constructor(readonly value: number) {

    }

    static create(value: number): GuitarYear {
        if (value < 1950) {
            throw new Error ("la guitarra es demasiado antigua")
        }
        return new GuitarYear(value)
    }
}
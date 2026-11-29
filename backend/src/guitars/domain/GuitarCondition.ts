type GuitarStatusValue = "good" | "regular" | "bad";

export class GuitarCondition {
    private constructor(readonly value: GuitarStatusValue) { }

    static create(value: string): GuitarCondition {
        if (value !== "good" && value !== "regular" && value !== "bad") {
            throw new Error("El estado de la guitarra no es compatible")
        }
        return new GuitarCondition(value);
    }

}
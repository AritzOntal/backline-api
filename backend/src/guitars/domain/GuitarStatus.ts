type GuitarStatusValue = "good" | "regular" | "bad";

export class GuitarStatus {
    private constructor(readonly value: GuitarStatusValue) { }

    static create(value: string): GuitarStatus {
        if (value !== "good" && value !== "regular" && value !== "bad") {
            throw new Error("El estado de la guitarra no es compatible")
        }
        return new GuitarStatus(value);
    }
}
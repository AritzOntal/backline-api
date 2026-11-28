import { GuitarYear } from "../../../src/guitars/domain/GuitarYear"

describe("GuitarYear", () => {
    it("Lanza error al meter guitarra muy antigua", () => {
        expect(() =>  GuitarYear.create(1920)).toThrow();
    });

    it("Acepta guitarra con antiguedad correcta", () => {
        expect(() => GuitarYear.create(2000)).not.toThrow
    });
});
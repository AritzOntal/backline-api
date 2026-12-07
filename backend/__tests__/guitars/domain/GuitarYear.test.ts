import { GuitarYear } from "../../../src/contexts/inventory/guitars/domain/GuitarYear"
import { GuitarCondition } from "../../../src/contexts/inventory/guitars/domain/GuitarCondition"


describe("GuitarYear", () => {
    it("Acepta guitarra con antiguedad correcta", () => {
        expect(() => GuitarYear.create(1960)).not.toThrow
    });

    it("Lanza error al meter guitarra antiguedad incorrecta", () => {
        expect(() => GuitarYear.create(1920)).toThrow();
    });

});

describe("GuitarStatus", () => {
    it("Acepta al meter un estado correcto", () => {
        expect(() => GuitarCondition.create("good")).not.toThrow;
    });

    it("Lanza error al meter estado incorrecto", () => {
        expect(() => GuitarCondition.create("Incorrecto")).toThrow();

    });

});
export class GuitarNotFound extends Error {
    constructor(readonly guitarId: number) {
        super("La guitarra con id: "+guitarId+" no existe");
    }
}
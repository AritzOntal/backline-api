import { Router } from "express";
import { PostGuitarController } from "./PostGuitarController";


//RECIBE UN CONTROLADOR Y DEVUELVE UN ROUTER
export function guitarsRouter(controller: PostGuitarController): Router {
    const router = Router();
    router.post('/guitars', controller.run);
    return router;
}